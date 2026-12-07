'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import TurnstileWidget from '../components/TurnstileWidget';
import useIntakeSubmission from '../components/useIntakeSubmission';
import { NEXT_STEPS, POD_BUDGET_RANGES, POD_PROJECT_TYPES } from '../../lib/intake-schema.mjs';
import { trackEvent } from '../../lib/analytics.mjs';

const FieldError = ({ id, message }) => (message ? <p className="pf-error" id={id} role="alert">{message}</p> : null);

export default function PodsClientForm({ turnstileSiteKey = '' }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [projectOverview, setProjectOverview] = useState('');
  const [consentToContact, setConsentToContact] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const successRef = useRef(null);
  const hasTrackedStartRef = useRef(false);

  const { status, errors, result, clearError, submit, turnstileWidgetIdRef, onTurnstileToken, onTurnstileExpire } = useIntakeSubmission({
    endpoint: '/api/pods',
    allowedPaths: ['pod'],
    turnstileSiteKey
  });

  function handleFormStart() {
    if (!hasTrackedStartRef.current) {
      hasTrackedStartRef.current = true;
      trackEvent('form_start', { form: 'pod_request' });
    }
  }

  const isSuccess = status.state === 'success' && result;
  useEffect(() => {
    if (isSuccess) {
      successRef.current?.focus();
      trackEvent('form_sent', { form: 'pod_request', projectType });
    }
  }, [isSuccess, projectType]);

  function handleSubmit(event) {
    event.preventDefault();
    submit({
      values: {
        path: 'pod',
        fullName,
        email,
        organisation,
        projectType,
        budgetRange,
        projectOverview,
        consentToContact
      },
      honeypot
    });
  }

  const fieldProps = (name) => ({
    'data-field': name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `pod-${name}-error` : undefined
  });

  return (
    <div className="pf-root">
      <style>{`
        .pf-root {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pf-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .pf-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        @media (max-width: 680px) {
          .pf-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        .pf-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 0;
        }

        .pf-field label {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          letter-spacing: 0.02em;
        }

        .pf-input {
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

        .pf-input:focus {
          outline: none;
          border-color: var(--forest, #183A37);
          box-shadow: 0 0 0 3px rgba(24, 58, 55, 0.08);
        }

        .pf-input.has-error {
          border-color: #C62828;
        }

        .pf-error {
          font: 500 12px/1.3 'Space Grotesk', sans-serif;
          color: #C62828;
          margin: 0;
        }

        .pf-consent {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          cursor: pointer;
        }

        .pf-consent input {
          margin-top: 3px;
          accent-color: var(--forest, #183A37);
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }

        .pf-consent a {
          color: var(--forest, #183A37);
          text-decoration: underline;
        }

        .pf-submit {
          align-self: flex-start;
          min-height: 50px;
          padding: 15px 32px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          border-radius: 3px;
          font: 700 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
        }

        .pf-submit:hover:not(:disabled) {
          background: #183A37;
          color: #F5F4F1;
          border-color: #183A37;
          transform: translateY(-1px);
        }

        .pf-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .pf-status {
          padding: 14px 16px;
          border-radius: 3px;
          font-size: 14px;
          line-height: 1.5;
          margin: 0;
        }

        .pf-status-error {
          background: #FFF3F3;
          border: 1px solid #E5B4B4;
          color: #8B1E1E;
        }

        .pf-success {
          background: #FAF9F4;
          border: 1px solid rgba(24, 58, 55, 0.16);
          border-left: 4px solid #B8933F;
          border-radius: 4px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .pf-success h3 {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #183A37;
        }

        .pf-success p {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #3B3F46;
        }

        .pf-ref {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #183A37;
          background: #FFFFFF;
          border: 1px solid rgba(24, 58, 55, 0.15);
          padding: 10px 14px;
          border-radius: 3px;
          width: fit-content;
        }

        .pf-steps {
          margin: 4px 0 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 14px;
          line-height: 1.55;
          color: #3B3F46;
        }

        .pf-hp {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          overflow: hidden;
        }

        @media (max-width: 480px) {
          .pf-submit {
            width: 100%;
          }
        }
      `}</style>

      {isSuccess ? (
        <div className="pf-success" ref={successRef} tabIndex={-1} role="status" aria-live="polite">
          <h3>Builder Pod request received.</h3>
          <p>{result.message}</p>
          {result.reference ? <div className="pf-ref">Reference: {result.reference}</div> : null}
          <ol className="pf-steps">
            {NEXT_STEPS.pod.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ) : (
        <form className="pf-form" onSubmit={handleSubmit} onFocus={handleFormStart} noValidate>
          <div className="pf-hp" aria-hidden="true">
            <label htmlFor="pod-company-website">Company website</label>
            <input
              id="pod-company-website"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <div className="pf-grid">
            <div className="pf-field">
              <label htmlFor="pod-fullName">Your name *</label>
              <input
                id="pod-fullName"
                type="text"
                className={`pf-input${errors.fullName ? ' has-error' : ''}`}
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  clearError('fullName');
                }}
                autoComplete="name"
                required
                {...fieldProps('fullName')}
              />
              <FieldError id="pod-fullName-error" message={errors.fullName} />
            </div>

            <div className="pf-field">
              <label htmlFor="pod-email">Work email *</label>
              <input
                id="pod-email"
                type="email"
                className={`pf-input${errors.email ? ' has-error' : ''}`}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError('email');
                }}
                autoComplete="email"
                required
                {...fieldProps('email')}
              />
              <FieldError id="pod-email-error" message={errors.email} />
            </div>
          </div>

          <div className="pf-grid">
            <div className="pf-field">
              <label htmlFor="pod-organisation">Company / Organization *</label>
              <input
                id="pod-organisation"
                type="text"
                className={`pf-input${errors.organisation ? ' has-error' : ''}`}
                value={organisation}
                onChange={(event) => {
                  setOrganisation(event.target.value);
                  clearError('organisation');
                }}
                autoComplete="organization"
                required
                {...fieldProps('organisation')}
              />
              <FieldError id="pod-organisation-error" message={errors.organisation} />
            </div>

            <div className="pf-field">
              <label htmlFor="pod-projectType">Project type *</label>
              <select
                id="pod-projectType"
                className={`pf-input${errors.projectType ? ' has-error' : ''}`}
                value={projectType}
                onChange={(event) => {
                  setProjectType(event.target.value);
                  clearError('projectType');
                }}
                required
                {...fieldProps('projectType')}
              >
                <option value="">Select a solution</option>
                {POD_PROJECT_TYPES.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <FieldError id="pod-projectType-error" message={errors.projectType} />
            </div>
          </div>

          <div className="pf-field">
            <label htmlFor="pod-budgetRange">Budget range *</label>
            <select
              id="pod-budgetRange"
              className={`pf-input${errors.budgetRange ? ' has-error' : ''}`}
              value={budgetRange}
              onChange={(event) => {
                setBudgetRange(event.target.value);
                clearError('budgetRange');
              }}
              required
              {...fieldProps('budgetRange')}
            >
              <option value="">Select an estimated sprint budget</option>
              {POD_BUDGET_RANGES.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FieldError id="pod-budgetRange-error" message={errors.budgetRange} />
          </div>

          <div className="pf-field">
            <label htmlFor="pod-projectOverview">Project overview *</label>
            <textarea
              id="pod-projectOverview"
              rows={5}
              className={`pf-input${errors.projectOverview ? ' has-error' : ''}`}
              placeholder="Outline the system, workflow, or technical constraint you need solved, plus your target timeline."
              value={projectOverview}
              onChange={(event) => {
                setProjectOverview(event.target.value);
                clearError('projectOverview');
              }}
              required
              {...fieldProps('projectOverview')}
            />
            <FieldError id="pod-projectOverview-error" message={errors.projectOverview} />
          </div>

          <label className="pf-consent">
            <input
              type="checkbox"
              checked={consentToContact}
              onChange={(event) => {
                setConsentToContact(event.target.checked);
                clearError('consentToContact');
              }}
              {...fieldProps('consentToContact')}
            />
            <span>
              I agree to Ighodalo Labs reviewing this brief and contacting me about a Builder Pod engagement, in line with the{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </span>
          </label>
          <FieldError id="pod-consentToContact-error" message={errors.consentToContact} />

          <TurnstileWidget
            siteKey={turnstileSiteKey}
            action="pod_request"
            onToken={onTurnstileToken}
            onExpire={onTurnstileExpire}
            widgetIdRef={turnstileWidgetIdRef}
          />

          {status.state === 'error' && status.message ? (
            <p className="pf-status pf-status-error" role="alert">{status.message}</p>
          ) : null}

          <button type="submit" className="pf-submit" disabled={status.state === 'submitting'}>
            {status.state === 'submitting' ? 'Sending request...' : 'Request a Builder Pod'}
          </button>
        </form>
      )}
    </div>
  );
}
