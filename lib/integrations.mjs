import crypto from 'node:crypto';
import { formatAcknowledgement, formatInternalNotification, LABS_EMAIL } from './email-templates.mjs';

export { formatInternalNotification as formatNotificationEmail };

const configurationError = name => Object.assign(new Error('configuration'), { safeCode: `missing_${name.toLowerCase()}` });

const required = name => {
  const value = process.env[name];
  if (!value || value.trim() === '') throw configurationError(name);
  return value.trim();
};

// Abuse controls may only be skipped by `next dev`. Any production runtime,
// including `next start` on a developer machine, fails closed.
export const isProductionRuntime = () => process.env.NODE_ENV === 'production';

const supabaseUrl = () => required('NEXT_PUBLIC_SUPABASE_URL').replace(/\/$/, '');
const supabaseHeaders = () => {
  const key = required('SUPABASE_SERVICE_ROLE_KEY');
  return { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
};
const bucket = () => process.env.SUPABASE_APPLICATIONS_BUCKET?.trim() || 'application-attachments';

export async function verifyTurnstile(token, remoteIp, fetcher = fetch) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (isProductionRuntime()) return { ok: false, code: 'missing_turnstile_secret_key' };
    return { ok: true, unconfigured: true };
  }
  if (!token) return { ok: false, code: 'turnstile_required' };
  if (token.length > 2048) return { ok: false, code: 'turnstile_rejected' };
  const body = new URLSearchParams({ secret, response: token, idempotency_key: crypto.randomUUID() });
  if (remoteIp && remoteIp !== 'unknown') body.set('remoteip', remoteIp);
  try {
    const endpoint = process.env.TURNSTILE_VERIFY_URL?.trim() || 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    const response = await fetcher(endpoint, { method: 'POST', body, cache: 'no-store' });
    const result = await response.json();
    return { ok: result.success === true, code: result.success === true ? null : 'turnstile_rejected' };
  } catch {
    return { ok: false, code: 'turnstile_unavailable' };
  }
}

const developmentHits = new Map();
export async function checkRateLimit(key, options = {}) {
  const now = options.now?.() ?? Date.now();
  const limit = options.limit ?? 5;
  const windowSeconds = options.windowSeconds ?? 900;
  const fetcher = options.fetcher ?? fetch;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    if (isProductionRuntime()) return { ok: false, code: 'missing_upstash_redis_rest_url' };
    const recent = (developmentHits.get(key) || []).filter(time => now - time < windowSeconds * 1000);
    if (recent.length >= limit) return { ok: false, code: 'rate_limited' };
    developmentHits.set(key, [...recent, now]);
    return { ok: true, developmentOnly: true };
  }
  try {
    const response = await fetcher(`${url.replace(/\/$/, '')}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify([['INCR', key], ['EXPIRE', key, windowSeconds, 'NX']]), cache: 'no-store' });
    if (!response.ok) return { ok: false, code: 'rate_limit_unavailable' };
    const result = await response.json();
    const ok = Number(result?.[0]?.result || 0) <= limit;
    return { ok, code: ok ? null : 'rate_limited' };
  } catch {
    return { ok: false, code: 'rate_limit_unavailable' };
  }
}

export async function findApplication(idempotencyKey) {
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=*`, { headers: supabaseHeaders(), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_lookup_failed' });
  return (await response.json())[0] || null;
}

export async function uploadPrivateAttachment(path, attachment) {
  const headers = supabaseHeaders();
  const response = await fetch(`${supabaseUrl()}/storage/v1/object/${bucket()}/${path}`, { method: 'POST', headers: { apikey: headers.apikey, Authorization: headers.Authorization, 'Content-Type': attachment.contentType, 'x-upsert': 'false' }, body: attachment.file, cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' });
}

export async function insertApplication(row) {
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?on_conflict=idempotency_key`, { method: 'POST', headers: { ...supabaseHeaders(), Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify(row), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' });
  const rows = await response.json();
  return rows[0] || findApplication(row.idempotency_key);
}

export async function updateApplication(id, values) {
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: supabaseHeaders(), body: JSON.stringify(values), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_update_failed' });
}

export async function sendEmail({ to, subject, text, html, replyTo, idempotencyKey }) {
  const apiKey = required('EMAIL_PROVIDER_API_KEY');
  const from = required('EMAIL_FROM');
  const endpoint = process.env.EMAIL_API_URL?.trim() || 'https://api.resend.com/emails';
  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({ from, to: [to], subject, text, ...(html ? { html } : {}), ...(replyTo ? { reply_to: replyTo } : {}) }),
      cache: 'no-store'
    });
  } catch {
    throw Object.assign(new Error('email'), { safeCode: 'email_provider_unreachable' });
  }
  if (!response.ok) throw Object.assign(new Error('email'), { safeCode: 'email_provider_failed' });
}

export function internalRecipient(path) {
  const applications = process.env.APPLICATION_NOTIFICATION_EMAIL?.trim() || LABS_EMAIL;
  if (path === 'contact') return process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || applications;
  return applications;
}

export async function sendNotification(application) {
  const { subject, text } = formatInternalNotification(application, { reviewUrl: process.env.INTAKE_REVIEW_URL?.trim() || '' });
  await sendEmail({ to: internalRecipient(application.application_path), subject, text, replyTo: application.email, idempotencyKey: `intake-notification-${application.id}` });
}

export async function sendAcknowledgement(application) {
  const { subject, text, html } = formatAcknowledgement(application);
  await sendEmail({ to: application.email, subject, text, html, replyTo: process.env.EMAIL_REPLY_TO?.trim() || LABS_EMAIL, idempotencyKey: `intake-acknowledgement-${application.id}` });
}
