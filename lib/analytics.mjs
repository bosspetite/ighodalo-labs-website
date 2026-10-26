import { track } from '@vercel/analytics';

/**
 * Privacy-friendly event tracking with Vercel Analytics.
 *
 * Strictly cookieless and anonymous. Never transmits any user personal data,
 * contact details, answers, or attached file content.
 *
 * @param {string} name - Event name, e.g. 'form_start' or 'form_sent'
 * @param {Record<string, string | number | boolean>} [properties] - Non-PII metadata (e.g. form type, pathway)
 */
export function trackEvent(name, properties = {}) {
  if (typeof window === 'undefined') return;
  try {
    track(name, properties);
  } catch {
    // Fail silently so analytics never blocks or interferes with form workflows.
  }
}

