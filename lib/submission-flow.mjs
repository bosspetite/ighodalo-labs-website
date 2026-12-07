import { consentVersion, FORM_VERSION, privateAttachmentPath } from './application.mjs';

const SOURCES = { founder: '/apply/start', builder: '/apply/start', community: '/apply/start', contact: '/contact', pod: '/pods' };

export function applicationRow({ idempotencyKey, fingerprint, data, attachment, now }) {
  const { path, payload } = data;
  if (data.consentToContact !== true) throw Object.assign(new Error('consent'), { safeCode: 'consent_required' });
  return {
    idempotency_key: idempotencyKey,
    submission_fingerprint: fingerprint || null,
    form_version: FORM_VERSION,
    intake_mode: path === 'founder' ? (process.env.INTAKE_MODE || process.env.NEXT_PUBLIC_INTAKE_MODE || 'prelaunch') : null,
    application_path: path,
    full_name: data.fullName,
    email: data.email,
    location: data.location || null,
    organisation: path === 'community' ? payload.communityName : data.organisation || null,
    links: data.links,
    venture_description: path === 'founder' ? payload.description : null,
    entry_state: path === 'founder' ? payload.entryState : null,
    venture_context: path === 'founder' ? payload.operatingContext || null : null,
    evidence_constraints_questions: path === 'founder' ? payload.evidence || null : null,
    builder_capability: path === 'builder' ? payload.primaryCapability : null,
    builder_experience: path === 'builder' ? payload.experience : null,
    builder_availability: path === 'builder' ? payload.availability : null,
    builder_portfolio_links: path === 'builder' && payload.portfolioLinks.length ? payload.portfolioLinks.join('\n') : null,
    builder_sprint_available: path === 'builder' ? Boolean(payload.sprintAvailable) : null,
    community_name: path === 'community' ? payload.communityName : null,
    community_contribution: path === 'community' ? payload.category : null,
    community_description: path === 'community' ? payload.description : null,
    contact_topic: path === 'contact' ? payload.topic : null,
    contact_message: path === 'contact' ? payload.message : null,
    pod_project_type: path === 'pod' ? payload.projectType : null,
    pod_budget_range: path === 'pod' ? payload.budgetRange : null,
    pod_overview: path === 'pod' ? payload.projectOverview : null,
    consent_to_contact: true,
    consent_version: consentVersion(),
    consented_at: now(),
    source: SOURCES[path],
    submission_status: attachment ? 'processing' : 'received',
    review_status: 'new',
    notification_status: 'pending',
    notification_attempts: 0,
    acknowledgement_status: 'pending',
    acknowledgement_attempts: 0
  };
}

// Records an email outcome. A failure to record state must never turn a stored
// submission into an error for the applicant, so it is reported, not thrown.
async function recordEmailOutcome(deps, application, prefix, { error, now }) {
  const attempts = Number(application[`${prefix}_attempts`] || 0) + 1;
  const values = error
    ? { [`${prefix}_status`]: 'failed', [`${prefix}_attempts`]: attempts, [`${prefix}_last_attempted_at`]: now(), [`${prefix}_last_error`]: error.safeCode || `${prefix}_failed`, [`${prefix}_sent_at`]: null }
    : { [`${prefix}_status`]: 'sent', [`${prefix}_attempts`]: attempts, [`${prefix}_last_attempted_at`]: now(), [`${prefix}_last_error`]: null, [`${prefix}_sent_at`]: now() };
  try {
    await deps.updateApplication(application.id, values);
    return null;
  } catch (updateError) {
    return updateError.safeCode || 'state_update_failed';
  }
}

async function deliver(deps, application, prefix, send, now) {
  if (application[`${prefix}_status`] === 'sent') return { pending: false, failureCode: null, skipped: true };
  let error = null;
  try {
    await send(application);
  } catch (caught) {
    error = caught;
  }
  const stateFailure = await recordEmailOutcome(deps, application, prefix, { error, now });
  return { pending: Boolean(error), failureCode: error ? error.safeCode || `${prefix}_failed` : stateFailure, skipped: false };
}

/**
 * Order: persist, attach, notify Labs, acknowledge the applicant.
 * Only persistence and attachment storage can fail the request. Email outcomes
 * are recorded on the row and surfaced through the intake_attention view.
 */
export async function persistAndNotify({ idempotencyKey, fingerprint, data, attachment, now = () => new Date().toISOString(), deps }) {
  let application = await deps.findApplication(idempotencyKey);
  if (application && fingerprint && application.submission_fingerprint && application.submission_fingerprint !== fingerprint) {
    throw Object.assign(new Error('idempotency'), { safeCode: 'idempotency_conflict' });
  }
  const duplicate = Boolean(application);
  if (!application) application = await deps.insertApplication(applicationRow({ idempotencyKey, fingerprint, data, attachment, now }));

  if (attachment && application.submission_status !== 'received') {
    const attachmentPath = privateAttachmentPath(application.id, attachment.extension);
    try {
      await deps.uploadPrivateAttachment(attachmentPath, attachment);
      const attachmentValues = {
        attachment_path: attachmentPath,
        attachment_original_name: attachment.originalName,
        attachment_mime_type: attachment.contentType,
        attachment_size: attachment.size,
        submission_status: 'received'
      };
      await deps.updateApplication(application.id, attachmentValues);
      application = { ...application, ...attachmentValues };
    } catch (error) {
      await deps.updateApplication(application.id, {
        attachment_path: null,
        attachment_original_name: null,
        attachment_mime_type: null,
        attachment_size: null,
        submission_status: 'attachment_failed'
      }).catch(() => {});
      throw Object.assign(new Error('attachment'), { safeCode: error.safeCode || 'attachment_upload_failed' });
    }
  }

  const notification = await deliver(deps, application, 'notification', deps.sendNotification, now);
  const acknowledgement = await deliver(deps, application, 'acknowledgement', deps.sendAcknowledgement, now);

  return {
    application,
    reference: application.reference || null,
    duplicate,
    notificationPending: notification.pending,
    acknowledgementPending: acknowledgement.pending,
    failureCodes: [notification.failureCode, acknowledgement.failureCode].filter(Boolean)
  };
}
