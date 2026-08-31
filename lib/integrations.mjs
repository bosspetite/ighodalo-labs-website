import crypto from 'node:crypto';

const required = name => {
  const value = process.env[name];
  if (!value) throw Object.assign(new Error('configuration'), { safeCode: `missing_${name.toLowerCase()}` });
  return value;
};

const supabaseHeaders = () => ({ apikey: required('SUPABASE_SERVICE_ROLE_KEY'), Authorization: `Bearer ${required('SUPABASE_SERVICE_ROLE_KEY')}`, 'Content-Type': 'application/json' });

export async function verifyTurnstile(token, remoteIp, fetcher = fetch) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { ok: true, unconfigured: true };
  }
  if (!token) return { ok: false, code: 'turnstile_required' };
  if (token.length > 2048) return { ok: false, code: 'turnstile_rejected' };
  try {
    const body = new URLSearchParams({ secret, response: token, idempotency_key: crypto.randomUUID() });
    if (remoteIp) body.set('remoteip', remoteIp);
    const response = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, cache: 'no-store' });
    const result = await response.json();
    return { ok: result.success === true, code: result.success ? null : 'turnstile_rejected' };
  } catch {
    return { ok: false, code: 'turnstile_verification_failed' };
  }
}

const memoryHits = new Map();
export async function checkRateLimit(key, options = {}) {
  const now = options.now?.() ?? Date.now();
  const limit = options.limit ?? 5;
  const windowSeconds = options.windowSeconds ?? 900;
  const fetcher = options.fetcher ?? fetch;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    try {
      const endpoint = `${url.replace(/\/$/, '')}/pipeline`;
      const response = await fetcher(endpoint, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify([['INCR', key], ['EXPIRE', key, windowSeconds, 'NX']]),
        cache: 'no-store'
      });
      if (response.ok) {
        const result = await response.json();
        const count = Number(result?.[0]?.result || 0);
        const ok = count <= limit;
        return { ok, code: ok ? null : 'rate_limited', count };
      }
    } catch {
      // Redis network issue fallback to memory
    }
  }

  const recent = (memoryHits.get(key) || []).filter(time => now - time < windowSeconds * 1000);
  if (recent.length >= limit) return { ok: false, code: 'rate_limited' };
  memoryHits.set(key, [...recent, now]);
  return { ok: true, inMemory: true };
}

export async function findApplication(idempotencyKey) {
  const url = required('NEXT_PUBLIC_SUPABASE_URL');
  const response = await fetch(`${url}/rest/v1/applications?idempotency_key=eq.${encodeURIComponent(idempotencyKey)}&select=*`, { headers: supabaseHeaders(), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_lookup_failed' });
  return (await response.json())[0] || null;
}

export async function uploadPrivateAttachment(path, attachment) {
  const url = required('NEXT_PUBLIC_SUPABASE_URL');
  const key = required('SUPABASE_SERVICE_ROLE_KEY');
  const response = await fetch(`${url}/storage/v1/object/${required('SUPABASE_APPLICATIONS_BUCKET')}/${path}`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': attachment.contentType, 'x-upsert': 'false' }, body: attachment.file, cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' });
}

export async function insertApplication(row) {
  const url = required('NEXT_PUBLIC_SUPABASE_URL');
  const response = await fetch(`${url}/rest/v1/applications?on_conflict=idempotency_key`, { method: 'POST', headers: { ...supabaseHeaders(), Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify(row), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' });
  const rows = await response.json();
  return rows[0] || findApplication(row.idempotency_key);
}

export async function updateNotification(id, values) {
  const url = required('NEXT_PUBLIC_SUPABASE_URL');
  const response = await fetch(`${url}/rest/v1/applications?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: supabaseHeaders(), body: JSON.stringify({ ...values, updated_at: new Date().toISOString() }), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'notification_state_failed' });
}

export async function updateApplication(id, values) {
  const url = required('NEXT_PUBLIC_SUPABASE_URL');
  const response = await fetch(`${url}/rest/v1/applications?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', headers: supabaseHeaders(), body: JSON.stringify({ ...values, updated_at: new Date().toISOString() }), cache: 'no-store' });
  if (!response.ok) throw Object.assign(new Error('database'), { safeCode: 'database_update_failed' });
}

export function formatNotificationEmail(application) {
  const pathLabel = application.application_path ? application.application_path.charAt(0).toUpperCase() + application.application_path.slice(1) : 'General';
  const subject = `New ${pathLabel} application — Ighodalo Labs`;

  const lines = [
    'New application received.',
    '',
    'Application type:',
    pathLabel,
    '',
    'Applicant:',
    application.full_name || 'Not provided',
    '',
    'Email:',
    application.email || 'Not provided',
    '',
    'Location:',
    application.location || 'Not provided',
    '',
    'Submitted:',
    application.consented_at || new Date().toISOString(),
    '',
    'Application ID:',
    application.id || 'Pending',
    '',
    '--- Application Summary ---'
  ];

  if (application.application_path === 'founder') {
    lines.push(
      '',
      'Venture description:',
      application.venture_description || 'None',
      '',
      'Entry state:',
      application.entry_state || 'None',
      '',
      'Current operating context:',
      application.venture_context || 'None',
      '',
      'Evidence / constraints / questions:',
      application.evidence_constraints_questions || 'None',
      '',
      'Useful links:',
      application.links || 'None'
    );
  } else if (application.application_path === 'builder') {
    lines.push(
      '',
      'Capability:',
      application.builder_capability || 'None',
      '',
      'Experience:',
      application.builder_experience || 'None',
      '',
      'Availability:',
      application.builder_availability || 'None',
      '',
      'Portfolio / work links:',
      application.builder_portfolio_links || application.links || 'None'
    );
  } else if (application.application_path === 'community') {
    lines.push(
      '',
      'Community / team name:',
      application.community_name || 'None',
      '',
      'Contribution:',
      application.community_contribution || 'None',
      '',
      'Description:',
      application.community_description || 'None',
      '',
      'Useful links:',
      application.links || 'None'
    );
  }

  if (application.attachment_path || application.attachment_original_name || application.submission_status === 'processing') {
    lines.push('', 'Attachment:', 'An attachment was submitted and is stored securely in private Supabase Storage.');
  }

  return { subject, text: lines.join('\n') };
}

export async function sendNotification(application) {
  const apiKey = required('EMAIL_PROVIDER_API_KEY');
  const from = required('EMAIL_FROM');
  const to = required('APPLICATION_NOTIFICATION_EMAIL');
  const { subject, text } = formatNotificationEmail(application);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `application-notification-${application.id}`
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
    cache: 'no-store'
  });
  if (!response.ok) throw Object.assign(new Error('notification'), { safeCode: 'notification_provider_failed' });
}
