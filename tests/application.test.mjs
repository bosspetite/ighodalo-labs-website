import test from 'node:test';
import assert from 'node:assert/strict';
import { isHoneypotClean, MAX_ATTACHMENT_BYTES, validateApplication, validateAttachment } from '../lib/application.mjs';
import { checkRateLimit, formatNotificationEmail, verifyTurnstile } from '../lib/integrations.mjs';
import { persistAndNotify } from '../lib/submission-flow.mjs';

import { founder, builder, community, memoryDeps } from './fixtures.mjs';

test('Founder valid submission schema', () => { const result = validateApplication(founder); assert.equal(result.success, true); assert.equal(result.data.email, 'ada@example.com'); });
test('Builder valid submission schema', () => assert.equal(validateApplication(builder).success, true));
test('Community valid submission schema', () => assert.equal(validateApplication(community).success, true));
test('invalid path rejected', () => assert.equal(validateApplication({ ...founder, path: 'investor' }).success, false));
test('contact path is not accepted by the application route', () => assert.equal(validateApplication({ ...founder, path: 'contact' }).errors.path.length > 0, true));
test('invalid email rejected', () => assert.equal(validateApplication({ ...founder, email: 'not-email' }).errors.email.length > 0, true));
test('invalid URL rejected', () => assert.equal(validateApplication({ ...founder, links: 'javascript:alert(1)' }).errors.links.length > 0, true));
test('missing consent rejected', () => assert.equal(validateApplication({ ...founder, consentToContact: false }).errors.consentToContact.length > 0, true));
test('oversized attachment rejected', async () => { const file = { name: 'deck.pdf', type: 'application/pdf', size: MAX_ATTACHMENT_BYTES + 1 }; assert.equal((await validateAttachment(file)).code, 'attachment_size'); });
test('bad attachment type rejected', async () => { const file = new File([new Uint8Array([0x4d, 0x5a])], 'run.exe', { type: 'application/octet-stream' }); assert.equal((await validateAttachment(file)).code, 'attachment_type'); });
test('honeypot rejected', () => { assert.equal(isHoneypotClean('company.example'), false); assert.equal(isHoneypotClean(''), true); });
test('bad Turnstile rejected', async () => { const old = process.env.TURNSTILE_SECRET_KEY; process.env.TURNSTILE_SECRET_KEY = 'test'; const result = await verifyTurnstile('bad', '127.0.0.1', async () => ({ json: async () => ({ success: false }) })); if (old) process.env.TURNSTILE_SECRET_KEY = old; else delete process.env.TURNSTILE_SECRET_KEY; assert.equal(result.ok, false); });

const founderData = () => validateApplication(founder).data;
const statusUpdate = (calls, key) => calls.updates.find(values => key in values);

test('duplicate idempotency key does not create duplicate row or resend emails', async () => { const setup = memoryDeps({ existing: { id: 'app-1', reference: 'ILF-000001', submission_status: 'received', notification_status: 'sent', acknowledgement_status: 'sent' } }); const result = await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment: null, deps: setup.deps }); assert.equal(setup.calls.inserts, 0); assert.equal(setup.calls.notifications, 0); assert.equal(setup.calls.acknowledgements, 0); assert.equal(result.duplicate, true); assert.equal(result.reference, 'ILF-000001'); });
test('notification status transitions to sent', async () => { const setup = memoryDeps(); await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment: null, deps: setup.deps }); assert.equal(statusUpdate(setup.calls, 'notification_status').notification_status, 'sent'); });
test('notification failure transitions to failed and retry reuses row', async () => { const setup = memoryDeps({ notificationFails: true }); const first = await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment: null, deps: setup.deps }); assert.equal(first.notificationPending, true); assert.equal(statusUpdate(setup.calls, 'notification_status').notification_status, 'failed'); const retrySetup = memoryDeps({ existing: { id: 'app-1', submission_status: 'received', notification_status: 'failed', notification_attempts: 1, acknowledgement_status: 'sent' } }); await persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment: null, deps: retrySetup.deps }); assert.equal(retrySetup.calls.inserts, 0); const retried = statusUpdate(retrySetup.calls, 'notification_status'); assert.equal(retried.notification_status, 'sent'); assert.equal(retried.notification_attempts, 2); });
test('development rate limit rejects attempts beyond limit', async () => { const key = `test-${Date.now()}`; const now = () => 1000; for (let i = 0; i < 5; i++) assert.equal((await checkRateLimit(key, { now })).ok, true); const limited = await checkRateLimit(key, { now }); assert.equal(limited.ok, false); assert.equal(limited.code, 'rate_limited'); });
test('database failure does not attempt storage or notification', async () => { const setup = memoryDeps({ databaseFails: true }); await assert.rejects(() => persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment: null, deps: setup.deps }), error => error.safeCode === 'database_write_failed'); assert.equal(setup.calls.uploads, 0); assert.equal(setup.calls.notifications, 0); assert.equal(setup.calls.acknowledgements, 0); });
test('storage failure marks application recoverable and does not notify', async () => { const setup = memoryDeps({ storageFails: true }); const file = new File([new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])], 'deck.pdf', { type: 'application/pdf' }); const attachment = (await validateAttachment(file)).attachment; await assert.rejects(() => persistAndNotify({ idempotencyKey: 'stable_key_123456', data: founderData(), attachment, deps: setup.deps }), error => error.safeCode === 'attachment_upload_failed'); assert.equal(setup.calls.updates.at(-1).submission_status, 'attachment_failed'); assert.equal(setup.calls.updates.at(-1).attachment_path, null); assert.equal(setup.calls.notifications, 0); assert.equal(setup.calls.acknowledgements, 0); });
test('formatNotificationEmail formats structured subject and body correctly', () => {
  const sample = { id: 'app-999', reference: 'ILF-000999', application_path: 'founder', full_name: 'Ada Builder', email: 'ada@example.com', location: 'Lagos', venture_description: 'A venture', entry_state: 'Product', attachment_path: 'applications/app-999/doc.pdf', attachment_original_name: 'deck.pdf', created_at: '2026-09-17T10:00:00.000Z' };
  const { subject, text } = formatNotificationEmail(sample);
  assert.equal(subject, 'New Founder application ILF-000999 from Ada Builder');
  assert.equal(text.includes('Name: Ada Builder'), true);
  assert.equal(text.includes('Reference: ILF-000999'), true);
  assert.equal(text.includes('Submitted: 2026-09-17 10:00 UTC'), true);
  assert.equal(text.includes('Attachment: deck.pdf'), true);
});
