'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import useIntakeSubmission from '../components/useIntakeSubmission';
import { CONTACT_TOPICS, NEXT_STEPS } from '../../lib/intake-schema.mjs';
import { trackEvent } from '../../lib/analytics.mjs';

const FieldError = ({ id, message }) => (message ? <p className="cf-error" id={id} role="alert">{message}</p> : null);

export default function ContactForm({ turnstileSiteKey = '' }) {
  const searchParams = useSearchParams();
  const topicParam = searchParams?.get('topic');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [topic, setTopic] = useState(topicParam === 'partner' ? 'partner' : 'general');
  const [message, setMessage] = useState('');
  const [consentToContact, setConsentToContact] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const successRef = useRef(null);
  const { status, errors, result, clearError, submit } = useIntakeSubmission({
    endpoint: '/api/contact',
    allowedPaths: ['contact'],
    turnstileSiteKey
  });

  /*
    The initial state above already reads ?topic=partner on first render. This
    only has to catch the case where someone is already on /contact and then
    follows a Partner with us link, which navigates without remounting the
    form. Comparing the param during render does that in one pass instead of
    setting state from an effect. Code Review #24.
  */
  const [appliedTopicParam, setAppliedTopicParam] = useState(topicParam);
  if (topicParam !== appliedTopicParam) {
    setAppliedTopicParam(topicParam);
    if (topicParam === 'partner') setTopic('partner');
  }

  const hasTrackedStartRef = useRef(false);

  function handleFormStart() {
    if (!hasTrackedStartRef.current) {
      hasTrackedStartRef.current = true;
      trackEvent('form_start', { form: 'contact', topic });
    }
  }

  const isSuccess = status.state === 'success' && result;
  useEffect(() => {
    if (isSuccess) {
      successRef.current?.focus();
      trackEvent('form_sent', { form: 'contact', topic });
    }
  }, [isSuccess, topic]);

  function handleSubmit(event) {
    event.preventDefault();
    submit({ values: { path: 'contact', fullName, email, organisation, topic, message, consentToContact }, honeypot });
  }

  const fieldProps = name => ({
    'data-field': name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined
  });

  return (
    <div className="cf-root">
      <style>{`
        .cf-root {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .cf-lead {
          font-size: clamp(15px, 1.6vw, 17px);
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0 0 8px;
          max-width: 620px;
        }

        .cf-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cf-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        @media (max-width: 680px) {
          .cf-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        .cf-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .cf-field label {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          letter-spacing: 0.02em;
        }

        .cf-input {
          width: 100%;
          padding: 12px 14px;
          font-family: inherit;
          font-size: 15px;
          line-height: 1.5;
          color: var(--black, #1C1C1C);
          background: #FFFFFF;
          border: 1px solid var(--control-line, #7B8E8B);
          border-radius: 3px;
          box-sizing: border-box;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .cf-input:focus {
          outline: none;
          border-color: var(--forest, #183A37);
          box-shadow: 0 0 0 3px rgba(24, 58, 55, 0.08);
        }

        .cf-input.has-error {
          border-color: #C62828;
        }

        .cf-error {
          font: 500 12px/1.3 'Space Grotesk', sans-serif;
          color: #C62828;
          margin: 0;
        }

        .cf-consent {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          cursor: pointer;
        }

        .cf-consent input {
          margin-top: 3px;
          accent-color: var(--forest, #183A37);
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }

        .cf-consent a {
          color: var(--forest, #183A37);
          text-decoration: underline;
        }

        .cf-submit {
          align-self: flex-start;
          padding: 16px 32px;
          background: var(--forest, #183A37);
          color: #FFFFFF;
          border: none;
          border-radius: 3px;
          font: 700 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .cf-submit:hover:not(:disabled) {
          background: #244d48;
          transform: translateY(-1px);
        }

        .cf-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .cf-submit {
            align-self: stretch;
          }
        }

        .cf-status {
          padding: 12px 16px;
          border-radius: 3px;
          font-size: 14px;
          line-height: 1.5;
        }

        .cf-status.error {
          background: #FFEBEE;
          color: #C62828;
          border-left: 3px solid #C62828;
        }

        .cf-status.submitting {
          background: #E8F5E9;
          color: #2E7D32;
        }

        .cf-honeypot {
          display: none;
        }

        .cf-success {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 24px;
          background: #FAF9F6;
          border-left: 3px solid var(--gold, #B8933F);
          border-radius: 0 3px 3px 0;
        }

        .cf-success:focus {
          outline: none;
        }

        .cf-success-title {
          font: 700 clamp(22px, 3vw, 28px)/1.15 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .cf-reference {
          font: 600 13px/1.4 'Space Grotesk', sans-serif;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .cf-reference strong {
          font-size: 17px;
          letter-spacing: 0.04em;
          color: var(--forest, #183A37);
        }

        .cf-success ol {
          margin: 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
        }

        .cf-success p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
        }
      `}</style>

      <span className="contact-kicker">Send an Enquiry</span>

      {isSuccess ? (
        <div className="cf-success" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
          <h2 className="cf-success-title">Thank you, we have your message.</h2>
          {result.reference && <p className="cf-reference">Your reference <strong>{result.reference}</strong></p>}
          <ol>
            {NEXT_STEPS.contact.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p>
            {result.acknowledgementPending
              ? 'Your message is safely stored, but our confirmation email did not go out just now. Please keep this reference and quote it if you write to hello@ighodalolabs.com, and we will pick it up from there.'
              : `We have sent a confirmation with this reference to ${email.trim()}. If it has not arrived in a few minutes, it is worth checking your spam folder.`}
          </p>
        </div>
      ) : (
        <>
          <p className="cf-lead">Tell us what is on your mind. Every enquiry reaches the team directly and you will receive a reference by email.</p>
          <form className="cf-form" onSubmit={handleSubmit} onFocus={handleFormStart} noValidate>
            <div className="cf-grid">
              <div className="cf-field">
                <label htmlFor="contact-fullName">Full name *</label>
                <input id="contact-fullName" className={`cf-input ${errors.fullName ? 'has-error' : ''}`} type="text" autoComplete="name" maxLength={120} value={fullName} onChange={(e) => { setFullName(e.target.value); clearError('fullName'); }} {...fieldProps('fullName')} />
                <FieldError id="contact-fullName-error" message={errors.fullName} />
              </div>
              <div className="cf-field">
                <label htmlFor="contact-email">Email address *</label>
                <input id="contact-email" className={`cf-input ${errors.email ? 'has-error' : ''}`} type="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => { setEmail(e.target.value); clearError('email'); }} {...fieldProps('email')} />
                <FieldError id="contact-email-error" message={errors.email} />
              </div>
            </div>

            <div className="cf-grid">
              <div className="cf-field">
                <label htmlFor="contact-organisation">Organisation (optional)</label>
                <input id="contact-organisation" className="cf-input" type="text" autoComplete="organization" maxLength={160} value={organisation} onChange={(e) => setOrganisation(e.target.value)} />
              </div>
              <div className="cf-field">
                <label htmlFor="contact-topic">What is it about? *</label>
                <select id="contact-topic" className={`cf-input ${errors.topic ? 'has-error' : ''}`} value={topic} onChange={(e) => { setTopic(e.target.value); clearError('topic'); }} {...fieldProps('topic')}>
                  {CONTACT_TOPICS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <FieldError id="contact-topic-error" message={errors.topic} />
              </div>
            </div>

            <div className="cf-field">
              <label htmlFor="contact-message">Message *</label>
              <textarea id="contact-message" className={`cf-input ${errors.message ? 'has-error' : ''}`} rows={5} maxLength={4000} value={message} onChange={(e) => { setMessage(e.target.value); clearError('message'); }} {...fieldProps('message')} />
              <FieldError id="contact-message-error" message={errors.message} />
            </div>

            <label className="cf-consent">
              <input type="checkbox" checked={consentToContact} onChange={(e) => { setConsentToContact(e.target.checked); clearError('consentToContact'); }} {...fieldProps('consentToContact')} />
              <span>I consent to Ighodalo Labs contacting me about this submission. I have read the <Link href="/privacy">privacy policy</Link>.</span>
            </label>
            <FieldError id="contact-consentToContact-error" message={errors.consentToContact} />

            <div className="cf-honeypot" aria-hidden="true">
              <input name="companyWebsite" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
            </div>

            {turnstileSiteKey ? (
              <>
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
                <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-callback="onIghodaloTurnstile" data-expired-callback="onIghodaloTurnstileExpired"
              data-refresh-expired="auto" />
              </>
            ) : null}

            {status.message && status.state !== 'success' && (
              <div className={`cf-status ${status.state}`} role={status.state === 'error' ? 'alert' : 'status'}>{status.message}</div>
            )}

            <button type="submit" className="cf-submit" disabled={status.state === 'submitting'}>
              {status.state === 'submitting' ? 'Sending...' : 'Send enquiry'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
