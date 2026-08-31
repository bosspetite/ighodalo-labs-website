import { consentVersion, FORM_VERSION, privateAttachmentPath } from './application.mjs';

function applicationRow({ idempotencyKey, data, attachment, now }) {
  return {
    idempotency_key: idempotencyKey,
    form_version: FORM_VERSION,
    application_path: data.path,
    full_name: data.fullName,
    email: data.email,
    location: data.location || null,
    links: data.links,
    venture_description: data.path === 'founder' ? data.payload.description : null,
    entry_state: data.path === 'founder' ? data.payload.entryState : null,
    venture_context: data.path === 'founder' ? data.payload.operatingContext || null : null,
    evidence_constraints_questions: data.path === 'founder' ? data.payload.evidence || null : null,
    builder_capability: data.path === 'builder' ? data.payload.primaryCapability : null,
    builder_experience: data.path === 'builder' ? data.payload.experience : null,
    builder_availability: data.path === 'builder' ? data.payload.availability : null,
    builder_portfolio_links: data.path === 'builder' ? data.payload.portfolioLinks || null : null,
    community_name: data.path === 'community' ? data.payload.communityName : null,
    community_contribution: data.path === 'community' ? data.payload.category : null,
    community_description: data.path === 'community' ? data.payload.description : null,
    consent_to_contact: true,
    consent_version: consentVersion(),
    consented_at: now(),
    source: '/apply/start',
    submission_status: attachment ? 'processing' : 'received',
    notification_status: 'pending',
    notification_attempts: 0
  };
}

export async function persistAndNotify({ idempotencyKey, data, attachment, now = () => new Date().toISOString(), deps }) {
  let application = await deps.findApplication(idempotencyKey);
  if (!application) application = await deps.insertApplication(applicationRow({ idempotencyKey, data, attachment, now }));

  if (attachment && application.submission_status !== 'received') {
    const attachmentPath = privateAttachmentPath(application.id, attachment.extension);
    try {
      await deps.uploadPrivateAttachment(attachmentPath, attachment);
      const attachmentValues = {
        attachment_path: attachmentPath,
        attachment_original_name: attachment.originalName,
        attachment_mime_type: attachment.contentType,
        attachment_size: attachment.file.size,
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

  if (application.notification_status === 'sent') return { application, notificationPending: false, duplicate: true };
  const attempts = Number(application.notification_attempts || 0) + 1;
  try {
    await deps.sendNotification(application);
    await deps.updateNotification(application.id, { notification_status: 'sent', notification_attempts: attempts, notification_last_attempted_at: now(), notification_last_error: null, notification_sent_at: now() });
    return { application, notificationPending: false, duplicate: Boolean(application.created_at) };
  } catch (error) {
    await deps.updateNotification(application.id, { notification_status: 'failed', notification_attempts: attempts, notification_last_attempted_at: now(), notification_last_error: error.safeCode || 'notification_failed', notification_sent_at: null });
    return { application, notificationPending: true, failureCode: error.safeCode || 'notification_failed' };
  }
}
