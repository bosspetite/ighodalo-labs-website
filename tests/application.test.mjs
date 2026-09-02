import test from 'node:test';
import assert from 'node:assert/strict';
import { isHoneypotClean, MAX_ATTACHMENT_BYTES, validateApplication, validateAttachment } from '../lib/application.mjs';
import { checkRateLimit, formatNotificationEmail, verifyTurnstile } from '../lib/integrations.mjs';
import { persistAndNotify } from '../lib/submission-flow.mjs';

const shared = { fullName: 'Ada Builder', email: 'ADA@EXAMPLE.COM', location: 'Lagos', links: 'https://example.com', consentToContact: true };
const founder = { ...shared, path: 'founder', description: 'A practical company serving a clear market need with structured execution, engineering talent, clear customer validation, and strong governance from inception to scale across our active operational markets.', entryState: 'Product', operatingContext: '', evidence: '' };
const builder = { ...shared, path: 'builder', primaryCapability: 'Operations', experience: 'Experienced, 3 to 5 years', availability: '6 to 10 hours', portfolioLinks: 'https://example.com/work' };
const community = { ...shared, path: 'community', communityName: 'Operators Network', category: 'operations', communityDescription: 'We bring experienced operators, technical advisors, and practical systems to accelerate venture studio development and support our cohort companies with structured resources, direct execution capability, and institutional depth across our network.' };

test('Founder valid submission schema', () => { const result = validateApplication(founder); assert.equal(result.success, true); assert.equal(result.data.email, 'ada@example.com'); });
test('Builder valid submission schema', () => assert.equal(validateApplication(builder).success, true));
test('Community valid submission schema', () => assert.equal(validateApplication(community).success, true));
test('invalid path rejected', () => assert.equal(validateApplication({ ...founder, path: 'investor' }).success, false));
test('invalid email rejected', () => assert.equal(validateApplication({ ...founder, email: 'not-email' }).errors.email.length > 0, true));
test('invalid URL rejected', () => assert.equal(validateApplication({ ...founder, links: 'javascript:alert(1)' }).errors.links.length > 0, true));
test('missing consent rejected', () => assert.equal(validateApplication({ ...founder, consentToContact: false }).errors.consentToContact.length > 0, true));
test('oversized attachment rejected', async () => { const file = { name: 'deck.pdf', type: 'application/pdf', size: MAX_ATTACHMENT_BYTES + 1 }; assert.equal((await validateAttachment(file)).code, 'attachment_size'); });
test('bad attachment type rejected', async () => { const file = new File([new Uint8Array([0x4d,0x5a])], 'run.exe', { type: 'application/octet-stream' }); assert.equal((await validateAttachment(file)).code, 'attachment_type'); });
test('honeypot rejected', () => { assert.equal(isHoneypotClean('company.example'), false); assert.equal(isHoneypotClean(''), true); });
test('bad Turnstile rejected', async () => { const old = process.env.TURNSTILE_SECRET_KEY; process.env.TURNSTILE_SECRET_KEY = 'test'; const result = await verifyTurnstile('bad', '127.0.0.1', async () => ({ json: async () => ({ success: false }) })); if (old) process.env.TURNSTILE_SECRET_KEY = old; else delete process.env.TURNSTILE_SECRET_KEY; assert.equal(result.ok, false); });

function memoryDeps({ existing = null, notificationFails = false, databaseFails = false, storageFails = false } = {}) {
  const calls = { inserts: 0, uploads: 0, notifications: 0, updates: [], applicationUpdates: [] };
  const stored = existing || { id: 'app-1', application_path: 'founder', submission_status: 'received', notification_status: 'pending', notification_attempts: 0 };
  return { calls, deps: { findApplication: async () => existing, uploadPrivateAttachment: async () => { calls.uploads++; if (storageFails) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' }); }, insertApplication: async row => { calls.inserts++; if (databaseFails) throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' }); return { ...stored, ...row }; }, updateApplication: async (_id, values) => calls.applicationUpdates.push(values), sendNotification: async () => { calls.notifications++; if (notificationFails) throw Object.assign(new Error('failed'), { safeCode: 'notification_provider_failed' }); }, updateNotification: async (_id, values) => calls.updates.push(values) } };
}

test('duplicate idempotency key does not create duplicate row', async () => { const setup = memoryDeps({ existing: { id: 'app-1', notification_status: 'sent', notification_attempts: 1 } }); await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment: null, deps: setup.deps }); assert.equal(setup.calls.inserts, 0); });
test('notification status transitions to sent', async () => { const setup = memoryDeps(); await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment: null, deps: setup.deps }); assert.equal(setup.calls.updates[0].notification_status, 'sent'); });
test('notification failure transitions to failed and retry reuses row', async () => { const setup = memoryDeps({ notificationFails: true }); const first = await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment: null, deps: setup.deps }); assert.equal(first.notificationPending, true); assert.equal(setup.calls.updates[0].notification_status, 'failed'); const retrySetup = memoryDeps({ existing: { id: 'app-1', submission_status: 'received', notification_status: 'failed', notification_attempts: 1 } }); await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment: null, deps: retrySetup.deps }); assert.equal(retrySetup.calls.inserts, 0); assert.equal(retrySetup.calls.updates[0].notification_status, 'sent'); });
test('development rate limit rejects attempts beyond limit', async () => { const key = `test-${Date.now()}`; const now = () => 1000; for (let i = 0; i < 5; i++) assert.equal((await checkRateLimit(key, { now })).ok, true); const limited = await checkRateLimit(key, { now }); assert.equal(limited.ok, false); assert.equal(limited.code, 'rate_limited'); });
test('database failure does not attempt storage or notification', async () => { const setup = memoryDeps({ databaseFails: true }); await assert.rejects(() => persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment: null, deps: setup.deps }), error => error.safeCode === 'database_write_failed'); assert.equal(setup.calls.uploads, 0); assert.equal(setup.calls.notifications, 0); });
test('storage failure marks application recoverable and does not notify', async () => { const setup = memoryDeps({ storageFails: true }); const file = new File([new Uint8Array([0x25,0x50,0x44,0x46,0x2d])], 'deck.pdf', { type: 'application/pdf' }); const attachment = (await validateAttachment(file)).attachment; await assert.rejects(() => persistAndNotify({ idempotencyKey: 'stable_key_123456', data: validateApplication(founder).data, attachment, deps: setup.deps }), error => error.safeCode === 'attachment_upload_failed'); assert.equal(setup.calls.applicationUpdates.at(-1).submission_status, 'attachment_failed'); assert.equal(setup.calls.applicationUpdates.at(-1).attachment_path, null); assert.equal(setup.calls.notifications, 0); });
test('formatNotificationEmail formats structured subject and body correctly', () => {
  const sample = { id: 'app-999', application_path: 'founder', full_name: 'Ada Builder', email: 'ada@example.com', location: 'Lagos', venture_description: 'A venture', entry_state: 'Product', attachment_path: 'path/doc.pdf' };
  const { subject, text } = formatNotificationEmail(sample);
  assert.equal(subject, 'New Founder Application — Ighodalo Labs');
  assert.equal(text.includes('Name:\nAda Builder'), true);
  assert.equal(text.includes('Application ID:\napp-999'), true);
  assert.equal(text.includes('Attachment submitted: Yes'), true);
});
