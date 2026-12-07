import { COMMUNITY_CATEGORIES, CONTACT_TOPICS, NEXT_STEPS, PATHWAY_LABELS } from './intake-schema.mjs';
import { INTAKE_MODE_COPY } from './intake-mode.mjs';

export const LABS_EMAIL = 'hello@ighodalolabs.com';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const oneLine = value => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
const listLinks = value => {
  if (Array.isArray(value)) return value.length ? value.join('\n') : 'None';
  return value ? String(value) : 'None';
};
const optionLabel = (options, value) => options.find(option => option.value === value)?.label || value || 'None';
const isApplication = path => path !== 'contact' && path !== 'pod';

function formatTimestamp(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return String(value);
  return `${date.toISOString().replace('T', ' ').slice(0, 16)} UTC`;
}

function detailLines(application) {
  switch (application.application_path) {
    case 'founder':
      return [
        ['Where they are', application.entry_state],
        ['What they are building', application.venture_description],
        ['Customers, revenue, team or operating context', application.venture_context],
        ['Constraints or questions', application.evidence_constraints_questions],
        ['Links', listLinks(application.links)]
      ];
    case 'builder':
      return [
        ['Primary capability', application.builder_capability],
        ['Experience', application.builder_experience],
        ['Availability', application.builder_availability],
        ['Open to paid contract sprints', application.builder_sprint_available ? 'Yes' : 'No'],
        ['Portfolio or work links', application.builder_portfolio_links],
        ['Other links', listLinks(application.links)]
      ];
    case 'community':
      return [
        ['Community or organisation', application.community_name],
        ['What they bring', optionLabel(COMMUNITY_CATEGORIES, application.community_contribution)],
        ['Description', application.community_description],
        ['Links', listLinks(application.links)]
      ];
    case 'contact':
      return [
        ['Organisation', application.organisation],
        ['Topic', optionLabel(CONTACT_TOPICS, application.contact_topic)],
        ['Message', application.contact_message]
      ];
    case 'pod':
      return [
        ['Company or organisation', application.organisation],
        ['Project type', application.pod_project_type],
        ['Budget range', application.pod_budget_range],
        ['Project overview', application.pod_overview]
      ];
    default:
      return [];
  }
}

export function formatInternalNotification(application, { reviewUrl = '' } = {}) {
  const label = PATHWAY_LABELS[application.application_path] || 'Intake';
  const kind = isApplication(application.application_path) ? 'application' : 'message';
  const reference = application.reference || 'Reference pending';
  const subject = `New ${label} ${kind} ${reference} from ${oneLine(application.full_name)}`.slice(0, 200);

  const lines = [
    `NEW ${label.toUpperCase()} ${kind.toUpperCase()}`,
    '',
    `Reference: ${reference}`,
    `Pathway: ${label}`,
    `Name: ${oneLine(application.full_name) || 'Not provided'}`,
    `Email: ${application.email || 'Not provided'}`,
    `Location: ${oneLine(application.location) || 'Not provided'}`,
    `Submitted: ${formatTimestamp(application.created_at)}`,
    `Consent version: ${application.consent_version || 'Not recorded'}`,
    '',
    'SUBMITTED ANSWERS'
  ];
  for (const [title, value] of detailLines(application)) lines.push('', `${title}:`, value ? String(value) : 'None');
  if (application.attachment_path) {
    lines.push('', `Attachment: ${application.attachment_original_name || 'file'} (stored privately in the application-attachments bucket at ${application.attachment_path})`);
  }
  lines.push(
    '',
    'HOW TO REVIEW',
    '1. Open the Supabase project for the website.',
    reviewUrl ? `   Direct link: ${reviewUrl}` : '   Go to Table Editor and open the applications table.',
    `2. Search the reference column for ${reference}.`,
    '3. Set review_owner to your name, change review_status, and add next_step and internal_notes.',
    '4. The intake_inbox view lists everything still open. See docs/INTAKE-OPERATIONS.md.',
    '',
    `Reply to this email to respond to ${oneLine(application.full_name) || 'the sender'} directly.`
  );
  return { subject, text: lines.join('\n') };
}

export function formatAcknowledgement(application) {
  const path = application.application_path;
  const label = PATHWAY_LABELS[path] || 'Ighodalo Labs';
  const reference = application.reference;
  const firstName = oneLine(application.full_name).split(' ')[0] || 'there';
  const steps = NEXT_STEPS[path] || NEXT_STEPS.contact;
  const isPrelaunchFounder = path === 'founder' && application.intake_mode !== 'open';
  const received = isApplication(path) ? `your ${label} application` : 'your message';
  /*
    This is the first thing a person hears back from us, so it opens by
    thanking them rather than confirming receipt of a submission.

    The prelaunch wording is read from INTAKE_MODE_COPY rather than written out
    again here. It used to be duplicated, and the two copies drifted the moment
    the page wording was improved.
  */
  const subject = isPrelaunchFounder
    ? `Thank you, your interest is registered (${reference})`
    : (isApplication(path)
      ? `Thank you, we have your ${label} application (${reference})`
      : `Thank you, we have your message (${reference})`);

  const intro = isPrelaunchFounder
    ? INTAKE_MODE_COPY.prelaunch.founderSuccessMessage
    : (isApplication(path)
      ? `Thank you for taking the time with this. We have ${received}, and a person here will read it.`
      : 'Thank you for writing to us. Your message has reached the Ighodalo Labs team.');
  const referenceLine = `Your reference is ${reference}. Keep it to hand if you write to us about this, and we will find your submission straight away.`;
  const closing = `There is nothing else you need to do, and no account to create. If you want to add anything at all, just reply to this email and it reaches us directly at ${LABS_EMAIL}.`;

  const text = [
    `Hello ${firstName},`,
    '',
    intro,
    '',
    referenceLine,
    '',
    'What happens next',
    ...steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    closing,
    '',
    'Ighodalo Labs',
    'An AI-native, builders-first venture studio'
  ].join('\n');

  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#F5F4F1;">
<div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:Arial,Helvetica,sans-serif;color:#1C1C1C;font-size:15px;line-height:1.6;">
<p style="margin:0 0 20px;font-weight:bold;color:#183A37;font-size:18px;">Ighodalo Labs</p>
<p style="margin:0 0 16px;">Hello ${escapeHtml(firstName)},</p>
<p style="margin:0 0 16px;">${escapeHtml(intro)}</p>
<p style="margin:0 0 24px;padding:12px 16px;background:#FFFFFF;border-left:3px solid #B8933F;">Your reference: <strong>${escapeHtml(reference)}</strong><br><span style="color:#3B3F46;font-size:13px;">Keep it to hand if you write to us about this.</span></p>
<p style="margin:0 0 8px;font-weight:bold;color:#183A37;">What happens next</p>
<ol style="margin:0 0 24px;padding-left:20px;">${steps.map(step => `<li style="margin:0 0 8px;">${escapeHtml(step)}</li>`).join('')}</ol>
<p style="margin:0 0 24px;">${escapeHtml(closing)}</p>
<p style="margin:0;color:#3B3F46;font-size:13px;">Ighodalo Labs<br>An AI-native, builders-first venture studio</p>
</div></body></html>`;

  return { subject, text, html };
}
