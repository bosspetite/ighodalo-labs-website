import test from 'node:test';
import assert from 'node:assert/strict';
import { submissionFingerprint, validateAttachment } from '../lib/application.mjs';
import { formatAcknowledgement, formatInternalNotification } from '../lib/email-templates.mjs';
import { allowedOrigins, handleIntakeRequest, isAllowedOrigin } from '../lib/intake-request.mjs';
import { checkRateLimit, internalRecipient, verifyTurnstile } from '../lib/integrations.mjs';
import { NEXT_STEPS, validateIntake } from '../lib/intake-schema.mjs';
import { applicationRow, persistAndNotify } from '../lib/submission-flow.mjs';
import { builder, community, founder, memoryDeps } from './fixtures.mjs';
import { getIntakeMode, isPrelaunch, INTAKE_MODE_COPY } from '../lib/intake-mode.mjs';

const contact = { path: 'contact', fullName: 'Grace Enquirer', email: 'grace@example.com', organisation: 'Example Org', topic: 'partnership', message: 'We would like to explore a partnership with the Studio.', consentToContact: 'true' };
const DASHES = /[—–]| - /;

function withEnv(values, fn) {
  const previous = {};
  for (const [key, value] of Object.entries(values)) {
    previous[key] = process.env[key];
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
  const restore = () => { for (const [key, value] of Object.entries(previous)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; } };
  try {
    const result = fn();
    if (result && typeof result.then === 'function') return result.finally(restore);
    restore();
    return result;
  } catch (error) {
    restore();
    throw error;
  }
}

let keyCounter = 0;
function intakeRequest(fields, { url = 'http://localhost:3000/api/applications', origin = 'http://localhost:3000', key, attachment } = {}) {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.set(name, value);
  if (attachment) form.set('attachment', attachment);
  const headers = { 'Idempotency-Key': key || `test_key_${Date.now()}_${keyCounter++}`, host: 'localhost:3000' };
  if (origin) headers.origin = origin;
  return new Request(url, { method: 'POST', headers, body: form });
}

function routeDeps(options = {}) {
  const setup = memoryDeps(options);
  setup.deps.checkRateLimit = async () => ({ ok: true });
  setup.deps.verifyTurnstile = async () => ({ ok: true });
  return setup;
}

const silence = async fn => { const info = console.info; console.info = () => {}; try { return await fn(); } finally { console.info = info; } };

// Validation: no invented values, no forced consent

test('consent false is rejected and never stored as true', async () => {
  const parsed = validateIntake({ ...founder, consentToContact: 'false' });
  assert.equal(parsed.success, false);
  assert.equal(parsed.data.consentToContact, false);
  assert.throws(() => applicationRow({ idempotencyKey: 'k', data: parsed.data, attachment: null, now: () => 'now' }), error => error.safeCode === 'consent_required');
  const setup = routeDeps();
  const response = await silence(() => handleIntakeRequest(intakeRequest({ ...founder, consentToContact: 'false' }), { deps: setup.deps }));
  assert.equal(response.status, 422);
  assert.equal(setup.calls.inserts, 0);
  assert.ok((await response.json()).errors.consentToContact);
});

test('invalid submissions return field errors and are not persisted', async () => {
  const setup = routeDeps();
  const response = await silence(() => handleIntakeRequest(intakeRequest({ path: 'founder', fullName: '', email: 'bob', description: '', entryState: 'Idea', consentToContact: 'true' }), { deps: setup.deps }));
  const body = await response.json();
  assert.equal(response.status, 422);
  assert.deepEqual(Object.keys(body.errors).sort(), ['description', 'email', 'fullName']);
  assert.equal(setup.calls.inserts, 0);
  assert.equal(setup.calls.notifications + setup.calls.acknowledgements, 0);
});

test('no values are invented for missing pathway answers', () => {
  const builderResult = validateIntake({ ...builder, primaryCapability: '', experience: '', availability: '' });
  assert.deepEqual(Object.keys(builderResult.errors).sort(), ['availability', 'experience', 'primaryCapability']);
  assert.equal(builderResult.data.payload.primaryCapability, '');
  const communityResult = validateIntake({ ...community, communityName: '', communityDescription: '' });
  assert.ok(communityResult.errors.communityName && communityResult.errors.communityDescription);
  assert.equal(communityResult.data.payload.communityName, '');
});

test('values outside the published option lists are rejected', () => {
  assert.ok(validateIntake({ ...builder, primaryCapability: 'Frontend' }).errors.primaryCapability);
  assert.ok(validateIntake({ ...community, category: 'bribery' }).errors.category);
  assert.ok(validateIntake({ ...founder, entryState: 'Unicorn' }).errors.entryState);
  assert.ok(validateIntake({ ...founder, entryState: 'Other: Corporate spinout' }).errors.entryState);
  assert.equal(validateIntake({ ...founder, entryState: 'Prototype' }).success, true);
  assert.ok(validateIntake({ ...contact, topic: 'spam' }).errors.topic);
});

test('contact validation requires a message and a topic', () => {
  assert.equal(validateIntake(contact).success, true);
  assert.ok(validateIntake({ ...contact, message: 'hi' }).errors.message);
});

// Each pathway through the shared route handler

for (const [name, fields, kind] of [['Founder', founder, 'application'], ['Builder', builder, 'application'], ['Community', community, 'application'], ['Contact', contact, 'contact']]) {
  test(`${name} submission is stored, notified, acknowledged and returns a reference`, async () => {
    const setup = routeDeps();
    const response = await silence(() => handleIntakeRequest(intakeRequest(fields), { kind, deps: setup.deps }));
    const body = await response.json();
    assert.equal(response.status, 201);
    assert.equal(body.ok, true);
    assert.equal(body.reference, 'ILF-000001');
    assert.equal(body.pathway, fields.path);
    assert.equal(setup.calls.inserts, 1);
    assert.equal(setup.calls.notifications, 1);
    assert.equal(setup.calls.acknowledgements, 1);
    const row = setup.calls.rows[0];
    assert.equal(row.application_path, fields.path);
    assert.equal(row.review_status, 'new');
    assert.equal(row.consent_to_contact, true);
    assert.equal(row.email, fields.email.toLowerCase());
    assert.match(row.submission_fingerprint, /^[a-f0-9]{64}$/);
  });
}

test('contact route forces the contact pathway and ignores attachments', async () => {
  const setup = routeDeps();
  const file = new File([new Uint8Array([0x25, 0x50, 0x44, 0x46])], 'deck.pdf', { type: 'application/pdf' });
  const response = await silence(() => handleIntakeRequest(intakeRequest({ ...contact, path: 'founder' }, { attachment: file }), { kind: 'contact', deps: setup.deps }));
  assert.equal(response.status, 201);
  assert.equal(setup.calls.rows[0].application_path, 'contact');
  assert.equal(setup.calls.rows[0].organisation, 'Example Org');
  assert.equal(setup.calls.uploads, 0);
});

test('application route rejects the contact pathway', async () => {
  const setup = routeDeps();
  const response = await silence(() => handleIntakeRequest(intakeRequest(contact), { deps: setup.deps }));
  assert.equal(response.status, 422);
  assert.equal(setup.calls.inserts, 0);
});

// Duplicates and idempotency

test('duplicate retry with the same key and content returns the stored reference without new emails', async () => {
  const data = validateIntake(founder).data;
  const fingerprint = submissionFingerprint(data, null);
  const setup = routeDeps({ existing: { id: 'app-1', reference: 'ILF-000007', submission_fingerprint: fingerprint, submission_status: 'received', notification_status: 'sent', acknowledgement_status: 'sent' } });
  const response = await silence(() => handleIntakeRequest(intakeRequest(founder), { deps: setup.deps }));
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.reference, 'ILF-000007');
  assert.equal(setup.calls.inserts + setup.calls.notifications + setup.calls.acknowledgements, 0);
});

test('a changed submission cannot silently reuse a stored record with an old key', async () => {
  const setup = routeDeps({ existing: { id: 'app-1', reference: 'ILF-000007', submission_fingerprint: 'a'.repeat(64), submission_status: 'received', notification_status: 'sent', acknowledgement_status: 'sent' } });
  const response = await silence(() => handleIntakeRequest(intakeRequest({ ...founder, description: 'A corrected description of what we are building now.' }), { deps: setup.deps }));
  assert.equal(response.status, 409);
  assert.equal((await response.json()).code, 'idempotency_conflict');
  assert.equal(setup.calls.inserts, 0);
});

// Email failures never undo a stored submission

test('acknowledgement failure keeps the submission and records the failure', async () => {
  const setup = memoryDeps({ acknowledgementFails: true });
  const result = await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateIntake(founder).data, attachment: null, deps: setup.deps });
  assert.equal(result.acknowledgementPending, true);
  assert.equal(result.notificationPending, false);
  assert.equal(result.reference, 'ILF-000001');
  const ack = setup.calls.updates.find(values => 'acknowledgement_status' in values);
  assert.equal(ack.acknowledgement_status, 'failed');
  assert.equal(ack.acknowledgement_last_error, 'email_provider_failed');
});

test('internal notification failure still acknowledges the applicant and responds 201', async () => {
  const setup = routeDeps({ notificationFails: true });
  const response = await silence(() => handleIntakeRequest(intakeRequest(builder), { deps: setup.deps }));
  const body = await response.json();
  assert.equal(response.status, 201);
  assert.equal(body.notificationPending, true);
  assert.equal(body.acknowledgementPending, false);
  assert.equal(setup.calls.acknowledgements, 1);
});

test('failure to record email state does not fail a stored submission', async () => {
  const setup = routeDeps({ stateUpdateFails: true });
  const response = await silence(() => handleIntakeRequest(intakeRequest(community), { deps: setup.deps }));
  assert.equal(response.status, 201);
});

test('only an already sent acknowledgement is skipped on retry', async () => {
  const setup = memoryDeps({ existing: { id: 'app-1', reference: 'ILB-000002', submission_status: 'received', notification_status: 'sent', acknowledgement_status: 'failed', acknowledgement_attempts: 1 } });
  await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateIntake(builder).data, attachment: null, deps: setup.deps });
  assert.equal(setup.calls.notifications, 0);
  assert.equal(setup.calls.acknowledgements, 1);
  assert.equal(setup.calls.updates[0].acknowledgement_attempts, 2);
});

// Attachments advertised by the UI

const bytes = (...values) => new Uint8Array(values);
const attachmentCases = [
  ['deck.pdf', 'application/pdf', bytes(0x25, 0x50, 0x44, 0x46, 0x2d), 'application/pdf'],
  ['notes.doc', 'application/msword', bytes(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1), 'application/msword'],
  ['notes.docx', 'application/zip', bytes(0x50, 0x4b, 0x03, 0x04), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['notes.docx', '', bytes(0x50, 0x4b, 0x03, 0x04), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['shot.png', 'image/png', bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a), 'image/png'],
  ['photo.jpg', 'image/jpeg', bytes(0xff, 0xd8, 0xff, 0xe0), 'image/jpeg'],
  ['photo.jpeg', 'image/pjpeg', bytes(0xff, 0xd8, 0xff, 0xe0), 'image/jpeg'],
  ['image.webp', 'image/webp', bytes(0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50), 'image/webp']
];
for (const [name, type, content, canonical] of attachmentCases) {
  test(`attachment ${name} (${type || 'no type'}) is accepted with canonical type ${canonical}`, async () => {
    const result = await validateAttachment(new File([content], name, { type }));
    assert.equal(result.ok, true);
    assert.equal(result.attachment.contentType, canonical);
  });
}

test('attachment with a spoofed extension is rejected', async () => {
  const result = await validateAttachment(new File([bytes(0x4d, 0x5a, 0x90, 0x00)], 'deck.pdf', { type: 'application/pdf' }));
  assert.equal(result.code, 'attachment_signature');
});

test('invalid attachment is reported as a field error and nothing is stored', async () => {
  const setup = routeDeps();
  const response = await silence(() => handleIntakeRequest(intakeRequest(founder, { attachment: new File([bytes(0x4d, 0x5a)], 'tool.exe') }), { deps: setup.deps }));
  assert.equal(response.status, 422);
  assert.ok((await response.json()).errors.attachment);
  assert.equal(setup.calls.inserts, 0);
});

test('valid image attachment is uploaded with its canonical type before emails are sent', async () => {
  const setup = routeDeps();
  const uploads = [];
  setup.deps.uploadPrivateAttachment = async (path, attachment) => { uploads.push({ path, type: attachment.contentType }); };
  const file = new File([bytes(0xff, 0xd8, 0xff, 0xe0)], 'photo.jpg', { type: 'image/jpeg' });
  const response = await silence(() => handleIntakeRequest(intakeRequest(founder, { attachment: file }), { deps: setup.deps }));
  assert.equal(response.status, 201);
  assert.equal(uploads[0].type, 'image/jpeg');
  assert.match(uploads[0].path, /^applications\/app-1\/[0-9a-f-]+\.jpg$/);
  const stored = setup.calls.updates.find(values => values.submission_status === 'received');
  assert.equal(stored.attachment_mime_type, 'image/jpeg');
});

// Abuse controls fail closed in production

test('production refuses submissions when Turnstile is not configured', async () => {
  await withEnv({ NODE_ENV: 'production', TURNSTILE_SECRET_KEY: undefined }, async () => {
    assert.equal((await verifyTurnstile('token', '1.1.1.1')).ok, false);
  });
});

test('production refuses submissions when rate limiting is not configured', async () => {
  await withEnv({ NODE_ENV: 'production', UPSTASH_REDIS_REST_URL: undefined, UPSTASH_REDIS_REST_TOKEN: undefined }, async () => {
    const result = await checkRateLimit('production-key');
    assert.equal(result.ok, false);
    assert.equal(result.code, 'missing_upstash_redis_rest_url');
  });
});

test('route returns 503 and stores nothing when production abuse controls are missing', async () => {
  await withEnv({ NODE_ENV: 'production', TURNSTILE_SECRET_KEY: undefined, UPSTASH_REDIS_REST_URL: undefined, UPSTASH_REDIS_REST_TOKEN: undefined }, async () => {
    const setup = memoryDeps();
    setup.deps.checkRateLimit = checkRateLimit;
    setup.deps.verifyTurnstile = verifyTurnstile;
    const response = await silence(() => handleIntakeRequest(intakeRequest(founder, { url: 'https://www.ighodalolabs.com/api/applications', origin: 'https://www.ighodalolabs.com' }), { deps: setup.deps }));
    assert.equal(response.status, 503);
    assert.equal(setup.calls.inserts, 0);
  });
});

test('rate limit provider outage fails closed', async () => {
  await withEnv({ UPSTASH_REDIS_REST_URL: 'https://redis.example', UPSTASH_REDIS_REST_TOKEN: 'token' }, async () => {
    const result = await checkRateLimit('outage', { fetcher: async () => { throw new Error('down'); } });
    assert.equal(result.ok, false);
  });
});

// Origin allowlist

const originRequest = (origin, host = 'www.ighodalolabs.com') => new Request('https://www.ighodalolabs.com/api/applications', { method: 'POST', headers: { ...(origin ? { origin } : {}), host } });

test('production origin allowlist has no shared hosting wildcard', () => {
  const env = { NODE_ENV: 'production', VERCEL_URL: 'ighodalo-labs-abc123.vercel.app' };
  assert.equal(isAllowedOrigin(originRequest('https://www.ighodalolabs.com'), env), true);
  assert.equal(isAllowedOrigin(originRequest('https://ighodalo-labs-abc123.vercel.app'), env), true);
  assert.equal(isAllowedOrigin(originRequest('https://attacker.vercel.app'), env), false);
  assert.equal(isAllowedOrigin(originRequest('https://evil.ighodalolabs.com.example'), env), false);
  assert.equal(isAllowedOrigin(originRequest('http://localhost:3000'), env), false);
  assert.equal(isAllowedOrigin(originRequest(null), env), false);
  assert.equal(allowedOrigins(env).some(origin => origin.includes('localhost')), false);
});

test('same host origin is accepted for preview deployments', () => {
  const env = { NODE_ENV: 'production' };
  assert.equal(isAllowedOrigin(originRequest('https://preview-branch.example.net', 'preview-branch.example.net'), env), true);
});

test('origin rejection stores nothing', async () => {
  const setup = routeDeps();
  const response = await silence(() => handleIntakeRequest(intakeRequest(founder, { origin: 'https://attacker.example' }), { deps: setup.deps }));
  assert.equal(response.status, 403);
  assert.equal(setup.calls.inserts, 0);
});

// Email content

const sampleRow = path => ({ id: 'app-1', reference: 'ILB-000042', application_path: path, full_name: 'Ada <b>Builder</b>', email: 'ada@example.com', created_at: '2026-09-17T10:00:00.000Z', builder_capability: 'AI & Data Systems', contact_topic: 'partnership', contact_message: 'Hello there, a message.' });

test('acknowledgement includes reference and pathway next steps for every pathway', () => {
  for (const path of ['founder', 'builder', 'community', 'contact']) {
    const { subject, text, html } = formatAcknowledgement(sampleRow(path));
    assert.ok(subject.includes('ILB-000042'));
    assert.ok(text.includes('Your reference is ILB-000042'));
    for (const step of NEXT_STEPS[path]) assert.ok(text.includes(step), `${path} step missing`);
    assert.ok(!html.includes('<b>Builder</b>'), 'applicant input must be escaped');
    assert.ok(text.includes('hello@ighodalolabs.com'));
  }
});

test('builder acknowledgement states that the Builders Network is not employment', () => {
  assert.match(formatAcknowledgement(sampleRow('builder')).text, /not employment with Ighodalo Labs/);
});

test('email copy contains no em dashes, en dashes or spaced hyphens', () => {
  for (const path of ['founder', 'builder', 'community', 'contact']) {
    const ack = formatAcknowledgement(sampleRow(path));
    const internal = formatInternalNotification(sampleRow(path), { reviewUrl: 'https://supabase.com/dashboard/project/x/editor' });
    for (const value of [ack.subject, ack.text, ack.html, internal.subject, internal.text]) assert.equal(DASHES.test(value), false, value);
  }
});

test('internal notification explains how to review the record', () => {
  const { subject, text } = formatInternalNotification(sampleRow('contact'), { reviewUrl: 'https://supabase.com/dashboard/project/x/editor' });
  assert.equal(subject, 'New Contact enquiry message ILB-000042 from Ada <b>Builder</b>');
  assert.ok(text.includes('Topic:\nPartnering with Ighodalo Labs'));
  assert.ok(text.includes('Direct link: https://supabase.com/dashboard/project/x/editor'));
  assert.ok(text.includes('intake_inbox'));
});

test('notifications default to hello@ighodalolabs.com and remain configurable', () => {
  withEnv({ APPLICATION_NOTIFICATION_EMAIL: undefined, CONTACT_NOTIFICATION_EMAIL: undefined }, () => {
    assert.equal(internalRecipient('founder'), 'hello@ighodalolabs.com');
    assert.equal(internalRecipient('contact'), 'hello@ighodalolabs.com');
  });
  withEnv({ APPLICATION_NOTIFICATION_EMAIL: 'apps@ighodalolabs.com', CONTACT_NOTIFICATION_EMAIL: 'enquiries@ighodalolabs.com' }, () => {
    assert.equal(internalRecipient('builder'), 'apps@ighodalolabs.com');
    assert.equal(internalRecipient('contact'), 'enquiries@ighodalolabs.com');
  });
});

test('INTAKE_MODE drives founder copy and falls back safely', () => {
  withEnv({ INTAKE_MODE: undefined, NEXT_PUBLIC_INTAKE_MODE: undefined }, () => {
    assert.equal(getIntakeMode(), 'prelaunch');
    assert.equal(isPrelaunch(), true);
    assert.equal(INTAKE_MODE_COPY.prelaunch.headerButton, 'Register interest');
    assert.equal(INTAKE_MODE_COPY.prelaunch.founderCTA, 'Register as a founder');
    assert.equal(INTAKE_MODE_COPY.prelaunch.founderStatusLabel, 'Opens January 2027');
    assert.equal(INTAKE_MODE_COPY.prelaunch.heroEyebrow, 'Venture intake opens January 2027');
  });

  withEnv({ INTAKE_MODE: 'open' }, () => {
    assert.equal(getIntakeMode(), 'open');
    assert.equal(isPrelaunch(), false);
    assert.equal(INTAKE_MODE_COPY.open.headerButton, 'Apply');
    assert.equal(INTAKE_MODE_COPY.open.founderCTA, 'Apply as a founder');
    assert.equal(INTAKE_MODE_COPY.open.founderStatusLabel, 'Open for applications');
    assert.equal(INTAKE_MODE_COPY.open.heroEyebrow, 'Open for applications');
  });

  withEnv({ INTAKE_MODE: 'unexpected_value' }, () => {
    assert.equal(getIntakeMode(), 'prelaunch');
    assert.equal(isPrelaunch(), true);
  });
});

test('founder submission row includes intake_mode matching environment', () => {
  withEnv({ INTAKE_MODE: 'prelaunch' }, () => {
    const parsed = validateIntake(founder);
    const row = applicationRow({ idempotencyKey: 'k_pre', data: parsed.data, attachment: null, now: () => 'now' });
    assert.equal(row.intake_mode, 'prelaunch');
  });

  withEnv({ INTAKE_MODE: 'open' }, () => {
    const parsed = validateIntake(founder);
    const row = applicationRow({ idempotencyKey: 'k_open', data: parsed.data, attachment: null, now: () => 'now' });
    assert.equal(row.intake_mode, 'open');
  });

  withEnv({ INTAKE_MODE: 'open' }, () => {
    const parsed = validateIntake(builder);
    const row = applicationRow({ idempotencyKey: 'k_bld', data: parsed.data, attachment: null, now: () => 'now' });
    assert.equal(row.intake_mode, null);
  });
});
