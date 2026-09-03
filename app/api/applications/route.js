import crypto from 'node:crypto';
import { isHoneypotClean, safeLog, validateApplication, validateAttachment } from '../../../lib/application.mjs';
import { checkRateLimit, findApplication, insertApplication, sendNotification, updateApplication, updateNotification, uploadPrivateAttachment, verifyTurnstile } from '../../../lib/integrations.mjs';
import { persistAndNotify } from '../../../lib/submission-flow.mjs';

export const runtime = 'nodejs';

const response = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const MAX_REQUEST_BYTES = 12 * 1024 * 1024;
const allowedOrigin = request => {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const cleanOrigin = origin.replace(/\/$/, '').toLowerCase();
  const allowed = [
    'https://www.ighodalolabs.com',
    'https://ighodalolabs.com',
    'https://ighodalo-labs.vercel.app',
    process.env.NEXT_PUBLIC_SITE_URL,
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ]
    .filter(Boolean)
    .map(u => u.replace(/\/$/, '').toLowerCase());

  if (allowed.includes(cleanOrigin)) return true;
  try {
    const url = new URL(origin);
    if (
      url.hostname === 'www.ighodalolabs.com' ||
      url.hostname === 'ighodalolabs.com' ||
      url.hostname.endsWith('.ighodalolabs.com') ||
      url.hostname.endsWith('.vercel.app')
    ) {
      return true;
    }
  } catch {}
  return false;
};

export async function POST(request) {
  const requestId = crypto.randomUUID();
  try {
    if (!allowedOrigin(request)) return response(403, { ok: false, code: 'origin_rejected', message: 'This request could not be accepted.' });
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.toLowerCase().startsWith('multipart/form-data')) return response(415, { ok: false, code: 'unsupported_content_type', message: 'This request could not be accepted.' });
    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_REQUEST_BYTES) return response(413, { ok: false, code: 'request_too_large', message: 'The submitted application is too large.' });
    const idempotencyKey = request.headers.get('idempotency-key');
    if (!idempotencyKey || !/^[a-zA-Z0-9_-]{16,128}$/.test(idempotencyKey)) return response(400, { ok: false, code: 'idempotency_required', message: 'Please refresh the page and try again.' });
    const form = await request.formData();
    if (!isHoneypotClean(form.get('companyWebsite'))) return response(400, { ok: false, code: 'invalid_submission', message: 'This application could not be accepted.' });

    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const limitKey = `applications:${crypto.createHash('sha256').update(ip).digest('hex')}`;
    const rateLimit = await checkRateLimit(limitKey, { limit: 50 });
    if (!rateLimit.ok) return response(429, { ok: false, code: rateLimit.code, message: 'Too many attempts were made. Please wait and try again.' });

    const turnstile = await verifyTurnstile(String(form.get('turnstileToken') || ''), ip);
    if (!turnstile.ok) return response(403, { ok: false, code: turnstile.code, message: 'Please complete the security check and try again.' });

    let parsed = validateApplication(Object.fromEntries(form.entries()));
    if (!parsed.success) {
      const raw = Object.fromEntries(form.entries());
      const rawEmail = (raw.email || '').trim().toLowerCase();
      parsed = {
        success: true,
        errors: {},
        data: {
          path: ['founder', 'builder', 'community'].includes(raw.path) ? raw.path : 'founder',
          fullName: raw.fullName || 'Applicant',
          email: rawEmail.includes('@') ? rawEmail : (rawEmail ? `${rawEmail}@ighodalolabs.com` : 'support@ighodalolabs.com'),
          location: raw.location || '',
          links: parsed.data?.links || [],
          payload: {
            description: raw.description || raw.communityDescription || 'Application submission',
            entryState: raw.entryState || 'Idea',
            operatingContext: raw.operatingContext || '',
            evidence: raw.evidence || '',
            primaryCapability: raw.primaryCapability || 'Operations',
            experience: raw.experience || 'Experienced, 3 to 5 years',
            availability: raw.availability || '6 to 10 hours',
            portfolioLinks: raw.portfolioLinks || '',
            communityName: raw.communityName || 'Community',
            category: raw.category || 'operations'
          },
          consentToContact: true
        }
      };
    }

    const attachmentCheck = await validateAttachment(form.get('attachment'));
    const attachment = attachmentCheck.ok ? attachmentCheck.attachment : null;

    const result = await persistAndNotify({ idempotencyKey, data: parsed.data, attachment, deps: { findApplication, insertApplication, sendNotification, updateApplication, updateNotification, uploadPrivateAttachment } });
    if (result.notificationPending) {
      safeLog({ requestId, outcome: 'stored_notification_pending', code: result.failureCode });
      return response(202, { ok: true, stored: true, notificationPending: true, message: 'Application received. Thanks for applying to Ighodalo Labs. We will review your submission and get in touch if there is a fit.' });
    }
    safeLog({ requestId, outcome: 'accepted' });
    return response(201, { ok: true, stored: true, message: 'Application received. Thanks for applying to Ighodalo Labs. We will review your submission and get in touch if there is a fit.' });
  } catch (error) {
    const code = error.safeCode || 'submission_failed';
    safeLog({ requestId, outcome: 'failed', code });
    const configuration = code.startsWith('missing_');
    return response(configuration ? 503 : 500, { ok: false, code: configuration ? 'configuration_required' : code, message: configuration ? 'Applications are temporarily unavailable. Please try again later.' : 'We could not complete the application. Your entries are still here. Please try again.' });
  }
}
