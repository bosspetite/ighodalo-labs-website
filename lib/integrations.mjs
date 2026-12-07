import crypto from 'node:crypto';
import pg from 'pg';
import { formatAcknowledgement, formatInternalNotification, LABS_EMAIL } from './email-templates.mjs';

export { formatInternalNotification as formatNotificationEmail };

const { Pool } = pg;

const configurationError = name => Object.assign(new Error('configuration'), { safeCode: `missing_${name.toLowerCase()}` });

const required = name => {
  const value = process.env[name];
  if (!value || value.trim() === '') throw configurationError(name);
  return value.trim();
};

// Abuse controls may only be skipped by `next dev`. Any production runtime,
// including `next start` on a developer machine, fails closed.
export const isProductionRuntime = () => process.env.NODE_ENV === 'production';

// --- Fly Postgres (preferred when DATABASE_URL is configured) ----------------

let pgPool = null;

function getPgPool() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;
  if (!pgPool) {
    const sslMode = process.env.PGSSLMODE?.trim().toLowerCase();
    const useSsl = sslMode === 'require' || connectionString.includes('sslmode=require');
    pgPool = new Pool({
      connectionString,
      max: Number(process.env.PG_POOL_MAX || 5),
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {})
    });
  }
  return pgPool;
}

const APPLICATION_COLUMNS = new Set([
  'idempotency_key',
  'submission_fingerprint',
  'form_version',
  'intake_mode',
  'application_path',
  'source',
  'full_name',
  'email',
  'location',
  'organisation',
  'links',
  'venture_description',
  'entry_state',
  'venture_context',
  'evidence_constraints_questions',
  'builder_capability',
  'builder_experience',
  'builder_availability',
  'builder_portfolio_links',
  'builder_sprint_available',
  'community_name',
  'community_contribution',
  'community_description',
  'contact_topic',
  'contact_message',
  'pod_project_type',
  'pod_budget_range',
  'pod_overview',
  'attachment_path',
  'attachment_original_name',
  'attachment_mime_type',
  'attachment_size',
  'consent_to_contact',
  'consent_version',
  'consented_at',
  'submission_status',
  'review_status',
  'notification_status',
  'notification_attempts',
  'notification_last_attempted_at',
  'notification_last_error',
  'notification_sent_at',
  'acknowledgement_status',
  'acknowledgement_attempts',
  'acknowledgement_last_attempted_at',
  'acknowledgement_last_error',
  'acknowledgement_sent_at'
]);

function filterAllowedEntries(obj) {
  return Object.entries(obj).filter(([key, value]) => APPLICATION_COLUMNS.has(key) && value !== undefined);
}

// --- Supabase fallback (when DATABASE_URL is not configured) -----------------

const supabaseUrl = () => required('NEXT_PUBLIC_SUPABASE_URL').replace(/\/$/, '');
const supabaseHeaders = () => {
  const key = required('SUPABASE_SERVICE_ROLE_KEY');
  return { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
};
const bucket = () => process.env.SUPABASE_APPLICATIONS_BUCKET?.trim() || 'application-attachments';

// --- Fly Tigris S3 (zero-dependency SigV4 PUT) -------------------------------

const sha256Hex = data => crypto.createHash('sha256').update(data).digest('hex');
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

function tigrisConfig() {
  const bucketName = (process.env.TIGRIS_BUCKET || process.env.BUCKET_NAME || '').trim();
  const accessKeyId = (process.env.AWS_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.AWS_SECRET_ACCESS_KEY || '').trim();
  if (!bucketName || !accessKeyId || !secretAccessKey) return null;
  const endpoint = (process.env.TIGRIS_ENDPOINT_URL || process.env.AWS_ENDPOINT_URL_S3 || 'https://fly.storage.tigris.dev').trim().replace(/\/$/, '');
  const region = (process.env.AWS_REGION || 'auto').trim();
  return { bucketName, accessKeyId, secretAccessKey, endpoint, region };
}

async function uploadToTigris(path, attachment, config) {
  const body = Buffer.from(await attachment.file.arrayBuffer());
  const payloadHash = sha256Hex(body);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const encodedKey = path.split('/').map(encodeURIComponent).join('/');
  const targetUrl = new URL(`${config.endpoint}/${encodeURIComponent(config.bucketName)}/${encodedKey}`);

  const canonicalHeaders = `content-type:${attachment.contentType}\nhost:${targetUrl.host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = ['PUT', targetUrl.pathname, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
  const credentialScope = `${dateStamp}/${config.region}/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, credentialScope, sha256Hex(canonicalRequest)].join('\n');

  const kDate = hmac(`AWS4${config.secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, config.region);
  const kService = hmac(kRegion, 's3');
  const kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${config.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(targetUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': attachment.contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization
    },
    body,
    cache: 'no-store'
  });
  if (!response.ok) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' });
}

// --- Health Check ------------------------------------------------------------

export async function checkDatabaseHealth() {
  const pool = getPgPool();
  if (pool) {
    try {
      await pool.query('SELECT 1');
      return { ok: true, driver: 'fly-postgres' };
    } catch {
      return { ok: false, driver: 'fly-postgres' };
    }
  }
  if (process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()) {
    return { ok: true, driver: 'supabase' };
  }
  return { ok: true, driver: 'unconfigured' };
}

// --- Abuse Controls ----------------------------------------------------------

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

// --- Persistence & Storage ---------------------------------------------------

export async function findApplication(idempotencyKey) {
  const pool = getPgPool();
  if (pool) {
    try {
      const result = await pool.query('SELECT * FROM public.applications WHERE idempotency_key = $1 LIMIT 1', [idempotencyKey]);
      return result.rows[0] || null;
    } catch {
      throw Object.assign(new Error('database'), { safeCode: 'database_lookup_failed' });
    }
  }
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=*`, { headers: supabaseHeaders(), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_lookup_failed' });
  return (await response.json())[0] || null;
}

export async function uploadPrivateAttachment(path, attachment) {
  const tigris = tigrisConfig();
  if (tigris) {
    return uploadToTigris(path, attachment, tigris);
  }
  const headers = supabaseHeaders();
  const response = await fetch(`${supabaseUrl()}/storage/v1/object/${bucket()}/${path}`, { method: 'POST', headers: { apikey: headers.apikey, Authorization: headers.Authorization, 'Content-Type': attachment.contentType, 'x-upsert': 'false' }, body: attachment.file, cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' });
}

export async function insertApplication(row) {
  const pool = getPgPool();
  if (pool) {
    const entries = filterAllowedEntries(row);
    const cols = entries.map(([k]) => `"${k}"`).join(', ');
    const placeholders = entries.map((_, i) => `$${i + 1}`).join(', ');
    const values = entries.map(([k, v]) => (k === 'links' ? JSON.stringify(v ?? []) : v));
    try {
      const result = await pool.query(
        `INSERT INTO public.applications (${cols}) VALUES (${placeholders}) ON CONFLICT (idempotency_key) DO NOTHING RETURNING *`,
        values
      );
      return result.rows[0] || findApplication(row.idempotency_key);
    } catch {
      throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' });
    }
  }
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?on_conflict=idempotency_key`, { method: 'POST', headers: { ...supabaseHeaders(), Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify(row), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' });
  const rows = await response.json();
  return rows[0] || findApplication(row.idempotency_key);
}

export async function updateApplication(id, values) {
  const pool = getPgPool();
  if (pool) {
    const entries = filterAllowedEntries(values);
    if (entries.length === 0) return;
    const setClause = entries.map(([k], i) => `"${k}" = $${i + 2}`).join(', ');
    const params = [id, ...entries.map(([k, v]) => (k === 'links' ? JSON.stringify(v ?? []) : v))];
    try {
      await pool.query(`UPDATE public.applications SET ${setClause} WHERE id = $1`, params);
      return;
    } catch {
      throw Object.assign(new Error('database'), { safeCode: 'database_update_failed' });
    }
  }
  const response = await fetch(`${supabaseUrl()}/rest/v1/applications?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: supabaseHeaders(), body: JSON.stringify(values), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_update_failed' });
}

// --- Email Delivery ----------------------------------------------------------

export async function sendEmail({ to, subject, text, html, replyTo, idempotencyKey }) {
  const apiKey = required('EMAIL_PROVIDER_API_KEY');
  const from = required('EMAIL_FROM');
  const endpoint = process.env.EMAIL_API_URL?.trim() || 'https://api.resend.com/emails';
  const recipients = (Array.isArray(to) ? to : String(to || '').split(','))
    .map(address => address.trim())
    .filter(Boolean);
  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
      body: JSON.stringify({ from, to: recipients, subject, text, ...(html ? { html } : {}), ...(replyTo ? { reply_to: replyTo } : {}) }),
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
