import crypto from 'node:crypto';
import { isHoneypotClean, safeLog, submissionFingerprint, validateAttachment } from './application.mjs';
import { APPLICATION_PATHS, validateIntake } from './intake-schema.mjs';
import * as integrations from './integrations.mjs';
import { persistAndNotify } from './submission-flow.mjs';

const MAX_REQUEST_BYTES = 12 * 1024 * 1024;
const CANONICAL_ORIGINS = ['https://www.ighodalolabs.com', 'https://ighodalolabs.com'];
const DEVELOPMENT_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000'];

const normalizeOrigin = value => String(value || '').trim().replace(/\/$/, '').toLowerCase();
const withHttps = host => (host ? `https://${host}` : '');

export function allowedOrigins(env = process.env) {
  const production = env.NODE_ENV === 'production';
  return [
    ...CANONICAL_ORIGINS,
    env.NEXT_PUBLIC_SITE_URL,
    withHttps(env.VERCEL_URL),
    withHttps(env.VERCEL_BRANCH_URL),
    withHttps(env.VERCEL_PROJECT_PRODUCTION_URL),
    env.FLY_APP_NAME ? `https://${env.FLY_APP_NAME}.fly.dev` : '',
    ...String(env.ALLOWED_ORIGINS || '').split(','),
    ...(production ? [] : DEVELOPMENT_ORIGINS)
  ].map(normalizeOrigin).filter(Boolean);
}

/**
 * Browser POSTs always carry an Origin header. It must match an explicit
 * allowlist entry or the host the request was served on. There is no wildcard
 * for shared hosting domains such as vercel.app.
 */
export function isAllowedOrigin(request, env = process.env) {
  const origin = normalizeOrigin(request.headers.get('origin'));
  if (!origin) return env.NODE_ENV !== 'production';
  if (allowedOrigins(env).includes(origin)) return true;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (!host) return false;
  const protocol = request.headers.get('x-forwarded-proto') || (env.NODE_ENV === 'production' ? 'https' : 'http');
  return origin === normalizeOrigin(`${protocol}://${host}`);
}

const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const MESSAGES = {
  application: 'Application received. Thank you for applying to Ighodalo Labs.',
  contact: 'Message received. Thank you for contacting Ighodalo Labs.',
  pod: 'Builder Pod request received. A Senior Project Lead will review your brief and follow up directly.'
};

/**
 * Handles one intake POST for the application, contact, or Builder Pod routes.
 * `deps` defaults to the real integrations and is replaced in tests.
 */
export async function handleIntakeRequest(request, { kind = 'application', route = '/api/applications', deps = integrations } = {}) {
  const requestId = crypto.randomUUID();
  const log = (outcome, code = null, reference = null) => safeLog({ requestId, route, outcome, code, reference });
  const allowedPaths = kind === 'contact' ? ['contact'] : kind === 'pod' ? ['pod'] : APPLICATION_PATHS;
  try {
    if (!isAllowedOrigin(request)) return log('rejected', 'origin_rejected'), json(403, { ok: false, code: 'origin_rejected', message: 'This request could not be accepted.' });
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.toLowerCase().startsWith('multipart/form-data')) return json(415, { ok: false, code: 'unsupported_content_type', message: 'This request could not be accepted.' });
    if (Number(request.headers.get('content-length') || 0) > MAX_REQUEST_BYTES) return json(413, { ok: false, code: 'request_too_large', message: 'The submission is too large. Attachments must be 10 MB or smaller.' });
    const idempotencyKey = request.headers.get('idempotency-key');
    if (!idempotencyKey || !/^[a-zA-Z0-9_-]{16,128}$/.test(idempotencyKey)) return json(400, { ok: false, code: 'idempotency_required', message: 'Please refresh the page and try again.' });

    const form = await request.formData();
    if (!isHoneypotClean(form.get('companyWebsite'))) return log('rejected', 'honeypot'), json(400, { ok: false, code: 'invalid_submission', message: 'This submission could not be accepted.' });

    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const limitKey = `${kind}:${crypto.createHash('sha256').update(ip).digest('hex')}`;
    const rateLimit = await deps.checkRateLimit(limitKey, { limit: kind === 'contact' ? 10 : 20 });
    if (!rateLimit.ok) {
      if (rateLimit.code?.startsWith('missing_')) throw Object.assign(new Error('configuration'), { safeCode: rateLimit.code });
      if (rateLimit.code === 'rate_limit_unavailable') throw Object.assign(new Error('rate limit'), { safeCode: rateLimit.code });
      return log('rejected', rateLimit.code), json(429, { ok: false, code: rateLimit.code, message: 'Too many attempts were made. Please wait a few minutes and try again.' });
    }

    // Validation runs before Turnstile so a correctable mistake does not spend
    // the applicant's single use security token.
    const input = Object.fromEntries([...form.entries()].filter(([, value]) => typeof value === 'string'));
    if (kind === 'contact') input.path = 'contact';
    if (kind === 'pod') input.path = 'pod';
    const parsed = validateIntake(input, { allowedPaths });
    const attachmentCheck = (kind === 'contact' || kind === 'pod') ? { ok: true, attachment: null } : await validateAttachment(form.get('attachment'));
    const errors = { ...parsed.errors, ...(attachmentCheck.ok ? {} : { attachment: attachmentCheck.message }) };
    if (Object.keys(errors).length > 0) {
      log('invalid', 'validation_failed');
      return json(422, { ok: false, code: 'validation_failed', errors, message: 'Please check the highlighted fields and try again.' });
    }

    const turnstile = await deps.verifyTurnstile(String(form.get('turnstileToken') || ''), ip);
    if (!turnstile.ok) {
      if (turnstile.code?.startsWith('missing_')) throw Object.assign(new Error('configuration'), { safeCode: turnstile.code });
      return log('rejected', turnstile.code), json(403, { ok: false, code: turnstile.code, message: 'Please complete the security check and try again.' });
    }

    const attachment = attachmentCheck.attachment;
    const fingerprint = submissionFingerprint(parsed.data, attachment);
    const result = await persistAndNotify({ idempotencyKey, fingerprint, data: parsed.data, attachment, deps });
    log(result.failureCodes.length ? 'stored_with_email_issues' : 'accepted', result.failureCodes.join(',') || null, result.reference);
    return json(result.duplicate ? 200 : 201, {
      ok: true,
      stored: true,
      reference: result.reference,
      pathway: parsed.data.path,
      notificationPending: result.notificationPending,
      acknowledgementPending: result.acknowledgementPending,
      message: MESSAGES[kind] || MESSAGES.application
    });
  } catch (error) {
    const code = error.safeCode || 'submission_failed';
    log('failed', code);
    if (code.startsWith('missing_')) return json(503, { ok: false, code: 'configuration_required', message: 'Submissions are temporarily unavailable. Please try again later or email hello@ighodalolabs.com.' });
    if (code === 'idempotency_conflict') return json(409, { ok: false, code, message: 'Your details changed since the last attempt. Please submit again.' });
    return json(500, { ok: false, code, message: 'We could not complete your submission. Your entries are still here. Please try again.' });
  }
}
