'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { checkAttachmentBasics, validateIntake } from '../../lib/intake-schema.mjs';

const newKey = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}_${Math.random().toString(36).slice(2)}`;

const resetTurnstile = () => {
  try { window.turnstile?.reset(); } catch {}
};

/*
  Two faults made the security check fail until the page was reloaded.

  First, a race. The widget is rendered by Cloudflare's own script, which looks
  up window.onIghodaloTurnstile by name when it solves. That global is assigned
  in an effect. When the script won the race the token was solved before the
  global existed, so it was never captured, the widget showed a tick, and
  submitting still said the check was incomplete. Reloading changed the timing,
  which is why a reload appeared to fix it.

  Second, expiry. A Turnstile token dies after about five minutes. The founder
  form takes longer than that to fill, so by the time it was submitted the token
  was often already gone.

  Asking the widget for its own answer at submit time removes the dependence on
  callback timing entirely, and data-refresh-expired="auto" on the widget keeps
  a long form from going stale.
*/
const readTurnstileToken = fallback => {
  try {
    const live = window.turnstile?.getResponse();
    if (typeof live === 'string' && live) return live;
  } catch {}
  return fallback;
};

/**
 * Shared submission behaviour for every intake form.
 *
 * Idempotency: a key is tied to the exact content being submitted. Retrying the
 * same content (double click, network drop) reuses the key so the server stores
 * one record. Any edit produces a new key, so a corrected submission can never
 * be matched to a record created from older content.
 */
export default function useIntakeSubmission({ endpoint, allowedPaths, turnstileSiteKey = '' }) {
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const keyRef = useRef(null);
  const signatureRef = useRef(null);

  useEffect(() => {
    window.onIghodaloTurnstile = token => setTurnstileToken(token);
    window.onIghodaloTurnstileExpired = () => setTurnstileToken('');
    return () => {
      delete window.onIghodaloTurnstile;
      delete window.onIghodaloTurnstileExpired;
    };
  }, []);

  const clearError = useCallback(name => setErrors(previous => (previous[name] ? { ...previous, [name]: undefined } : previous)), []);

  const focusFirstError = fieldErrors => {
    // Focus the first invalid field in page order, not error object order.
    requestAnimationFrame(() => {
      const first = [...document.querySelectorAll('[data-field]')].find(element => fieldErrors[element.dataset.field]);
      first?.focus();
    });
  };

  const showErrors = (fieldErrors, message) => {
    setErrors(fieldErrors);
    setStatus({ state: 'error', message });
    focusFirstError(fieldErrors);
  };

  async function submit({ values, attachment = null, honeypot = '' }) {
    if (status.state === 'submitting') return;

    const clientErrors = { ...validateIntake(values, { allowedPaths }).errors };
    const attachmentError = checkAttachmentBasics(attachment);
    if (attachmentError) clientErrors.attachment = attachmentError;
    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors, 'Please check the highlighted fields and try again.');
      return;
    }
    const activeToken = turnstileSiteKey ? readTurnstileToken(turnstileToken) : '';
    if (turnstileSiteKey && !activeToken) {
      setErrors({});
      resetTurnstile();
      setStatus({ state: 'error', message: 'The security check expired. It has been refreshed, please try again.' });
      return;
    }

    const signature = JSON.stringify({ values, attachment: attachment ? [attachment.name, attachment.size, attachment.lastModified] : null });
    if (signature !== signatureRef.current || !keyRef.current) {
      keyRef.current = newKey();
      signatureRef.current = signature;
    }

    const data = new FormData();
    for (const [name, value] of Object.entries(values)) data.set(name, typeof value === 'boolean' ? String(value) : value ?? '');
    data.set('companyWebsite', honeypot);
    data.set('turnstileToken', activeToken);
    if (attachment) data.set('attachment', attachment);

    setErrors({});
    setStatus({ state: 'submitting', message: 'Submitting securely...' });

    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Idempotency-Key': keyRef.current }, body: data });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.ok) {
        resetTurnstile();
        setTurnstileToken('');
        if (response.status === 409) signatureRef.current = null;
        if (response.status === 422 && body.errors) {
          showErrors(body.errors, body.message || 'Please check the highlighted fields and try again.');
          return;
        }
        setStatus({ state: 'error', message: body.message || 'We could not complete your submission. Your entries are still here. Please try again.' });
        return;
      }
      keyRef.current = null;
      signatureRef.current = null;
      setResult(body);
      setStatus({ state: 'success', message: body.message || '' });
    } catch {
      resetTurnstile();
      setTurnstileToken('');
      setStatus({ state: 'error', message: 'The connection was interrupted. Your entries are still here. Please try again.' });
    }
  }

  return { status, errors, result, clearError, submit, turnstileToken };
}
