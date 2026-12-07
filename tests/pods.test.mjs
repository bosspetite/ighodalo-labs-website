import test from 'node:test';
import assert from 'node:assert/strict';
import { validateIntake, POD_PROJECT_TYPES, POD_BUDGET_RANGES } from '../lib/intake-schema.mjs';
import { applicationRow, persistAndNotify } from '../lib/submission-flow.mjs';
import { formatAcknowledgement, formatInternalNotification } from '../lib/email-templates.mjs';

test('Builder Pod valid submission schema passes', () => {
  const result = validateIntake({
    path: 'pod',
    fullName: 'Tunde Balogun',
    email: 'tunde@enterprise.ng',
    organisation: 'Acme Holdings',
    projectType: POD_PROJECT_TYPES[0],
    budgetRange: POD_BUDGET_RANGES[1],
    projectOverview: 'We need a production multi-agent workflow with deterministic guardrails for compliance review.',
    consentToContact: true
  });
  assert.equal(result.success, true);
  assert.equal(result.data.path, 'pod');
  assert.equal(result.data.organisation, 'Acme Holdings');
  assert.equal(result.data.payload.projectType, POD_PROJECT_TYPES[0]);
});

test('Builder Pod rejects missing organisation and invalid project type', () => {
  const result = validateIntake({
    path: 'pod',
    fullName: 'Tunde Balogun',
    email: 'tunde@enterprise.ng',
    organisation: '',
    projectType: 'Generic Website',
    budgetRange: 'Free',
    projectOverview: 'Too short',
    consentToContact: true
  });
  assert.equal(result.success, false);
  assert.ok(result.errors.organisation);
  assert.ok(result.errors.projectType);
  assert.ok(result.errors.budgetRange);
  assert.ok(result.errors.projectOverview);
});

test('Builder submission preserves sprintAvailable flag', () => {
  const parsed = validateIntake({
    path: 'builder',
    fullName: 'Ada Okafor',
    email: 'ada@example.com',
    primaryCapability: 'Full-Stack Systems',
    experience: 'Senior, 6 to 9 years',
    availability: 'Part-time, 6 to 15 hours / week',
    sprintAvailable: true,
    consentToContact: true
  });
  assert.equal(parsed.success, true);
  assert.equal(parsed.data.payload.sprintAvailable, true);
  const row = applicationRow({
    idempotencyKey: 'test-sprint-flag-key-0001',
    fingerprint: 'fp1',
    data: parsed.data,
    attachment: null,
    now: () => '2026-12-01T10:00:00.000Z'
  });
  assert.equal(row.builder_sprint_available, true);
});

test('Builder Pod persistence and emails format cleanly without dashes', async () => {
  const parsed = validateIntake({
    path: 'pod',
    fullName: 'Tunde Balogun',
    email: 'tunde@enterprise.ng',
    organisation: 'Acme Holdings',
    projectType: POD_PROJECT_TYPES[2],
    budgetRange: POD_BUDGET_RANGES[2],
    projectOverview: 'Looking for algorithmic order execution and risk engine plumbing on MT5.',
    consentToContact: true
  });
  let storedRow = null;
  let notified = null;
  let acked = null;
  const result = await persistAndNotify({
    idempotencyKey: 'pod-test-key-12345678',
    fingerprint: 'pod-fp-1',
    data: parsed.data,
    attachment: null,
    deps: {
      findApplication: async () => null,
      insertApplication: async (row) => {
        storedRow = { id: 'uuid-1', reference: 'ILP-000001', created_at: '2026-12-01T10:00:00.000Z', ...row };
        return storedRow;
      },
      updateApplication: async (id, values) => {
        storedRow = { ...storedRow, ...values };
      },
      sendNotification: async (app) => {
        notified = formatInternalNotification(app);
      },
      sendAcknowledgement: async (app) => {
        acked = formatAcknowledgement(app);
      }
    }
  });
  assert.equal(result.reference, 'ILP-000001');
  assert.equal(storedRow.pod_project_type, POD_PROJECT_TYPES[2]);
  assert.match(notified.subject, /Builder Pod/);
  assert.match(notified.text, /Acme Holdings/);
  assert.match(acked.subject, /ILP-000001/);
  assert.equal(/[—–]| - /.test(notified.text + acked.text), false);
});
