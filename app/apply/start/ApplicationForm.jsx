'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import TurnstileWidget from '../../components/TurnstileWidget';
import useIntakeSubmission from '../../components/useIntakeSubmission';
import {
  APPLICATION_PATHS,
  ATTACHMENT_ACCEPT,
  ATTACHMENT_FIELD,
  ATTACHMENT_HINT,
  AVAILABILITY_OPTIONS as availabilityOptions,
  BUILDER_CAPABILITIES as builderCapabilities,
  ENTRY_STATES as entryStates,
  EXPERIENCE_LEVELS as experienceLevels,
  NEXT_STEPS,
  PATHWAY_LABELS
} from '../../../lib/intake-schema.mjs';
import { getIntakeMode, isPrelaunch, INTAKE_MODE_COPY } from '../../../lib/intake-mode.mjs';
import { trackEvent } from '../../../lib/analytics.mjs';

const FieldError = ({ id, message }) => (message ? <p className="app-error-msg" id={id} role="alert">{message}</p> : null);

export default function ApplicationForm({ initialPath = 'founder', initialSprintAvailable = false, turnstileSiteKey = '' }) {
  const validatedPath = initialPath === 'builder' ? 'builder' : 'founder';
  const [activePath, setActivePath] = useState(validatedPath);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [links, setLinks] = useState('');
  const [consentToContact, setConsentToContact] = useState(false);

  // Founder specific
  const [description, setDescription] = useState('');
  const [selectedEntryState, setSelectedEntryState] = useState('Idea');
  const [operatingContext, setOperatingContext] = useState('');
  const [evidence, setEvidence] = useState('');

  // Builder specific
  const [primaryCapability, setPrimaryCapability] = useState('Full-Stack Systems');
  const [experience, setExperience] = useState('Experienced, 3 to 5 years');
  const [availability, setAvailability] = useState('Part-time, 6 to 15 hours / week');
  const [portfolioLinks, setPortfolioLinks] = useState('');
  const [sprintAvailable, setSprintAvailable] = useState(Boolean(initialSprintAvailable));

  // General form states
  const [attachment, setAttachment] = useState(null);
  const [honeypot, setHoneypot] = useState('');
  const successRef = useRef(null);
  const { status, errors, result, clearError, submit, turnstileWidgetIdRef, onTurnstileToken, onTurnstileExpire } = useIntakeSubmission({
    endpoint: '/api/applications',
    allowedPaths: APPLICATION_PATHS,
    turnstileSiteKey
  });

  const intakeMode = getIntakeMode();
  const isPre = isPrelaunch();
  const intakeCopy = INTAKE_MODE_COPY[intakeMode];

  const ROUTE_BRIEFS = {
    founder: {
      title: 'Working with the Studio',
      points: [
        ['What it means', 'We work alongside you with builders, shared infrastructure and hands-on execution shaped around what your venture needs. This is not a funding application. Capital is one possible pathway later, where the evidence supports it.'],
        ['What we expect', 'Honest context, real commitment to the venture, and a willingness to test it against customer evidence. Evidence decides whether a venture continues, changes course or stops. We encourage every venture to keep a builder equity pool, so the people who help build the company share in its value.'],
        [isPre ? 'After you register' : 'After you apply', intakeCopy.founderAfterApply]
      ]
    },
    builder: {
      title: 'How the Builders Network works',
      points: [
        ['The Builders Network', 'Joining adds your capability, experience and availability to our Builders Network for review when ventures need hands-on contributors.'],
        ['Earn a stake', 'Ventures are encouraged to keep a builder equity pool. Meaningful contribution to a venture can earn you equity in it. Any equity is agreed in writing with that venture and depends on your contribution.'],
        ['Not employment', 'Joining the Builders Network is not an application for employment with Ighodalo Labs, and does not guarantee work.'],
        ['Venture Pods', 'When a venture needs what you bring, we may invite you into that venture’s Pod. A Pod is built around the venture, and any role, terms and time commitment are agreed for that venture.'],
        ['Venture Architects', 'Experienced members may be invited by Ighodalo Labs to guide ventures as Venture Architects.']
      ]
    }
  };

  /*
    Same shape as the contact form: validatedPath already seeds the initial
    state, so this only has to catch a switch between the founder and builder
    routes without a remount. Compared during render rather than set from an
    effect. Code Review #24.
  */
  const [appliedInitialPath, setAppliedInitialPath] = useState(initialPath);
  if (initialPath !== appliedInitialPath) {
    setAppliedInitialPath(initialPath);
    setActivePath(initialPath === 'builder' ? 'builder' : 'founder');
  }

  const hasTrackedStartRef = useRef(false);

  function handleFormStart() {
    if (!hasTrackedStartRef.current) {
      hasTrackedStartRef.current = true;
      trackEvent('form_start', { form: 'application', pathway: activePath });
    }
  }

  const isSuccess = status.state === 'success' && result;

  useEffect(() => {
    if (isSuccess) {
      successRef.current?.focus();
      trackEvent('form_sent', { form: 'application', pathway: activePath });
    }
  }, [isSuccess, activePath]);

  function handleSubmit(event) {
    event.preventDefault();
    const location = [city.trim(), country.trim()].filter(Boolean).join(', ');
    const values = { path: activePath, fullName, email, location, links, consentToContact };
    if (activePath === 'founder') {
      Object.assign(values, { description, entryState: selectedEntryState, operatingContext, evidence });
    } else if (activePath === 'builder') {
      Object.assign(values, { primaryCapability, experience, availability, portfolioLinks, sprintAvailable });
    }
    submit({ values, attachment, honeypot });
  }

  const fieldProps = name => ({
    'data-field': name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined
  });
  const brief = ROUTE_BRIEFS[activePath];
  const pathLabel = PATHWAY_LABELS[activePath] || (activePath === 'builder' ? 'Builders Network' : 'Founder');

  return (
    <section className="app-flow-section" aria-label="Application form">
      <style>{`
        .app-flow-section {
          background: var(--warm, #F5F4F1);
          color: var(--black, #1C1C1C);
          padding: 80px 0 120px;
          min-height: 80vh;
        }

        .app-flow-shell {
          max-width: 860px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* Pathway Header Row */
        .app-path-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--line, #E2E0DA);
        }

        .app-path-badge-text {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .app-path-switch-link {
          font: 500 13px/1 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s ease;
        }

        .app-path-switch-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        /* Main Form Frame */
        .app-form-card {
          background: #FFFFFF;
          border-radius: 4px;
          padding: 44px 40px;
          box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
        }

        @media (max-width: 600px) {
          .app-form-card {
            padding: 28px 18px;
          }
        }

        /* Success State */
        .app-success-box {
          text-align: center;
          padding: 60px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .app-success-icon {
          width: 56px;
          height: 56px;
          background: rgba(46, 125, 50, 0.1);
          color: #2E7D32;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 700;
        }

        .app-success-title {
          font: 700 32px/1.1 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .app-success-msg {
          font-size: 16px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          max-width: 540px;
          margin: 0;
        }

        /* Form Sections */
        .app-fieldset {
          border: none;
          padding: 0;
          margin: 0 0 36px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .app-legend {
          font: 700 18px/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin-bottom: 8px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          width: 100%;
        }

        /* Entry State Selector */
        .app-entry-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        @media (max-width: 768px) {
          .app-entry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .app-entry-grid {
            grid-template-columns: 1fr;
          }
        }

        .app-entry-chip {
          background: #FFFFFF;
          border: 1px solid var(--control-line, #7B8E8B);
          border-radius: 3px;
          padding: 12px 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: inherit;
          text-align: left;
        }

        .app-entry-chip:hover {
          border-color: var(--forest, #183A37);
        }

        .app-entry-chip.is-selected {
          background: var(--forest, #183A37);
          border-color: var(--forest, #183A37);
          color: #FFFFFF;
        }

        .app-chip-radio-circle {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid var(--control-line, #7B8E8B);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .app-entry-chip.is-selected .app-chip-radio-circle {
          border-color: var(--gold-text, #7A5F1E);
          background: var(--gold, #B8933F);
        }

        .app-chip-label {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.01em;
        }

        /* Form Fields */
        .app-field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .app-field-group label {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          letter-spacing: 0.02em;
        }

        .app-field-hint {
          font-size: 12px;
          color: rgba(24, 58, 55, 0.72);
          line-height: 1.4;
          margin: 0;
        }

        .app-input,
        .app-textarea {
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

        .app-input:focus,
        .app-textarea:focus {
          outline: none;
          border-color: var(--forest, #183A37);
          box-shadow: 0 0 0 3px rgba(24, 58, 55, 0.08);
        }

        .app-input.has-error,
        .app-textarea.has-error {
          border-color: #C62828;
        }

        .app-error-msg {
          font: 500 12px/1 'Space Grotesk', sans-serif;
          color: #C62828;
          margin: 4px 0 0;
        }

        .app-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        @media (max-width: 600px) {
          .app-grid-2 {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        /* Attachment & Consent */
        .app-consent-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          cursor: pointer;
        }

        .app-consent-row input[type="checkbox"] {
          margin-top: 3px;
          accent-color: var(--forest, #183A37);
          width: 16px;
          height: 16px;
        }

        .app-consent-row a {
          color: var(--forest, #183A37);
          text-decoration: underline;
        }

        /* Submit Button */
        .app-submit-btn {
          width: 100%;
          padding: 18px 32px;
          background: var(--forest, #183A37);
          color: #FFFFFF;
          border: none;
          border-radius: 3px;
          font: 700 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
          margin-top: 12px;
        }

        .app-submit-btn:hover:not(:disabled) {
          background: #244d48;
          transform: translateY(-1px);
        }

        .app-submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .app-status-box {
          padding: 12px 16px;
          border-radius: 3px;
          font-size: 14px;
          line-height: 1.5;
          margin-top: 16px;
        }

        .app-status-box.error {
          background: #FFEBEE;
          color: #C62828;
          border-left: 3px solid #C62828;
        }

        .app-status-box.submitting {
          background: #E8F5E9;
          color: #2E7D32;
        }

        .honeypot {
          display: none;
        }

        /* Route Brief */
        .app-route-brief {
          margin: 0 0 36px;
          padding: 18px 20px;
          background: #FFFFFF;
          border-left: 3px solid var(--gold, #B8933F);
          border-radius: 0 3px 3px 0;
        }

        .app-route-brief-title {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          margin: 0 0 12px;
        }

        .app-route-brief ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .app-route-brief li {
          font-size: 14px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
        }

        .app-route-brief strong {
          font: 600 13px/1.4 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin-right: 6px;
        }

        /* Confirmation */
        .app-success-box:focus {
          outline: none;
        }

        .app-reference {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 14px 28px;
          background: #FFFFFF;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 3px;
        }

        .app-reference span {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .app-reference strong {
          font: 700 22px/1.1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          color: var(--forest, #183A37);
        }

        .app-next-steps {
          width: 100%;
          max-width: 540px;
          text-align: left;
        }

        .app-next-steps h3 {
          font: 700 16px/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0 0 10px;
        }

        .app-next-steps ol {
          margin: 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
        }

        .app-chip-error {
          outline: 1px solid #C62828;
          outline-offset: 4px;
          border-radius: 3px;
        }
      `}</style>

      <div className="app-flow-shell">
        <div className="app-form-card">
          <div className="app-path-header-row">
            <span className="app-path-badge-text">
              {activePath === 'founder'
                ? (isPre ? 'Founder Interest Registration' : 'Founder Application')
                : 'Builders Network Registration'}
            </span>
            <Link href="/apply" className="app-path-switch-link">
              View all pathways <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {isSuccess ? (
            <div className="app-success-box" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
              <div className="app-success-icon" aria-hidden="true">✓</div>
              <h2 className="app-success-title">
                {activePath === 'founder' ? intakeCopy.founderSuccessTitle : 'Thank you, we have your details.'}
              </h2>
              <p className="app-success-msg">
                {activePath === 'founder'
                  ? intakeCopy.founderSuccessMessage
                  : `Thank you${fullName.trim() ? `, ${fullName.trim().split(' ')[0]}` : ''}. Your registration for the Builders Network is safely with the Ighodalo Labs team.`}
              </p>
              {result.reference && (
                <div className="app-reference">
                  <span>Your reference</span>
                  <strong>{result.reference}</strong>
                </div>
              )}
              <div className="app-next-steps">
                <h3>What happens next</h3>
                <ol>
                  {(NEXT_STEPS[activePath] || []).map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <p className="app-success-msg">
                {result.acknowledgementPending
                  ? 'Your submission is safely stored, but our confirmation email did not go out just now. Please keep this reference and quote it if you write to hello@ighodalolabs.com, and we will pick it up from there.'
                  : `We have sent a confirmation with this reference to ${email.trim()}. If it has not arrived in a few minutes, it is worth checking your spam folder, or write to hello@ighodalolabs.com quoting your reference and we will help.`}
              </p>
              <Link className="button button-primary" href="/">Return to homepage ↗</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onFocus={handleFormStart} noValidate>
              {brief && (
                <aside className="app-route-brief" aria-label={brief.title}>
                  <p className="app-route-brief-title">{brief.title}</p>
                  <ul>
                    {brief.points.map(([label, text]) => (
                      <li key={label}><strong>{label}.</strong>{text}</li>
                    ))}
                  </ul>
                </aside>
              )}

              {/* Founder Section */}
              {activePath === 'founder' && (
                <fieldset className="app-fieldset">
                  <legend className="app-legend">Where you are</legend>

                  <div className="app-field-group">
                    <label id="entryStateLabel">Which of these best describes where you are today?</label>
                    <div className={`app-entry-grid ${errors.entryState ? 'app-chip-error' : ''}`} role="radiogroup" aria-labelledby="entryStateLabel">
                      {entryStates.map((state) => {
                        const isSelected = selectedEntryState === state;
                        return (
                          <button
                            key={state}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            tabIndex={0}
                            className={`app-entry-chip ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => { setSelectedEntryState(state); clearError('entryState'); }}
                            {...(isSelected ? { 'data-field': 'entryState' } : {})}
                          >
                            <span className="app-chip-radio-circle" />
                            <span className="app-chip-label">{state}</span>
                          </button>
                        );
                      })}
                    </div>
                    <FieldError id="entryState-error" message={errors.entryState} />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="founderDescription">Describe what you are building in detail *</label>
                    <textarea
                      id="founderDescription"
                      className={`app-textarea ${errors.description ? 'has-error' : ''}`}
                      rows={5}
                      maxLength={2000}
                      placeholder="Tell us about the company, the problem you are solving, who the customer is, and what you have built or validated so far."
                      value={description}
                      onChange={(e) => { setDescription(e.target.value); clearError('description'); }}
                      required
                      {...fieldProps('description')}
                    />
                    <FieldError id="description-error" message={errors.description} />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="operatingContext">Current customers, revenue, team, or operating context (optional)</label>
                    <textarea
                      id="operatingContext"
                      className="app-textarea"
                      rows={3}
                      maxLength={2000}
                      placeholder="Share anything about current customers, traction, revenue, team background, or existing partners."
                      value={operatingContext}
                      onChange={(e) => setOperatingContext(e.target.value)}
                    />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="evidence">Key constraints or questions you are currently facing (optional)</label>
                    <textarea
                      id="evidence"
                      className="app-textarea"
                      rows={3}
                      maxLength={2000}
                      placeholder="What is currently the hardest bottleneck holding the venture back? (e.g. Technical execution, channel distribution, unit economics)"
                      value={evidence}
                      onChange={(e) => setEvidence(e.target.value)}
                    />
                  </div>
                </fieldset>
              )}

              {/* Builder Section */}
              {activePath === 'builder' && (
                <fieldset className="app-fieldset">
                  <legend className="app-legend">Your capability & availability</legend>

                  <div className="app-field-group">
                    <label id="primaryCapabilityLabel">Primary capability *</label>
                    <div className={`app-entry-grid ${errors.primaryCapability ? 'app-chip-error' : ''}`} role="radiogroup" aria-labelledby="primaryCapabilityLabel">
                      {builderCapabilities.map((cap) => {
                        const isSelected = primaryCapability === cap;
                        return (
                          <button
                            key={cap}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            tabIndex={0}
                            className={`app-entry-chip ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => { setPrimaryCapability(cap); clearError('primaryCapability'); }}
                            {...(isSelected ? { 'data-field': 'primaryCapability' } : {})}
                          >
                            <span className="app-chip-radio-circle" />
                            <span className="app-chip-label">{cap}</span>
                          </button>
                        );
                      })}
                    </div>
                    <FieldError id="primaryCapability-error" message={errors.primaryCapability} />
                  </div>

                  <div className="app-grid-2">
                    <div className="app-field-group">
                      <label htmlFor="builderExperience">Experience level *</label>
                      <select
                        id="builderExperience"
                        className={`app-input ${errors.experience ? 'has-error' : ''}`}
                        value={experience}
                        onChange={(e) => { setExperience(e.target.value); clearError('experience'); }}
                        {...fieldProps('experience')}
                      >
                        {experienceLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>{lvl}</option>
                        ))}
                      </select>
                      <FieldError id="experience-error" message={errors.experience} />
                    </div>

                    <div className="app-field-group">
                      <label htmlFor="builderAvailability">Weekly availability *</label>
                      <select
                        id="builderAvailability"
                        className={`app-input ${errors.availability ? 'has-error' : ''}`}
                        value={availability}
                        onChange={(e) => { setAvailability(e.target.value); clearError('availability'); }}
                        {...fieldProps('availability')}
                      >
                        {availabilityOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <FieldError id="availability-error" message={errors.availability} />
                    </div>
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="portfolioLinks">Portfolio, GitHub, or previous work links (optional)</label>
                    <p className="app-field-hint">One complete web address per line.</p>
                    <textarea
                      id="portfolioLinks"
                      className={`app-textarea ${errors.portfolioLinks ? 'has-error' : ''}`}
                      rows={3}
                      placeholder={'https://github.com/yourhandle\nhttps://yourportfolio.com'}
                      value={portfolioLinks}
                      onChange={(e) => { setPortfolioLinks(e.target.value); clearError('portfolioLinks'); }}
                      {...fieldProps('portfolioLinks')}
                    />
                    <FieldError id="portfolioLinks-error" message={errors.portfolioLinks} />
                  </div>

                  <label className="app-consent-box" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', fontSize: '14px', lineHeight: 1.5, color: 'var(--graphite, #3B3F46)' }}>
                    <input
                      type="checkbox"
                      checked={sprintAvailable}
                      onChange={(e) => setSprintAvailable(e.target.checked)}
                      style={{ marginTop: '3px', accentColor: 'var(--forest, #183A37)', width: '16px', height: '16px', flexShrink: 0 }}
                    />
                    <span>
                      <strong>Available for paid Builder Pod sprints:</strong> I am also open to paid, fixed-scope 2 to 4 week enterprise engineering sprints alongside venture building.
                    </span>
                  </label>
                </fieldset>
              )}

              {/* Shared Contact Details */}
              <fieldset className="app-fieldset">
                <legend className="app-legend">Your details</legend>

                <div className="app-grid-2">
                  <div className="app-field-group">
                    <label htmlFor="fullName">Full name *</label>
                    <input
                      id="fullName"
                      className={`app-input ${errors.fullName ? 'has-error' : ''}`}
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => { setFullName(e.target.value); clearError('fullName'); }}
                      required
                      {...fieldProps('fullName')}
                    />
                    <FieldError id="fullName-error" message={errors.fullName} />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="email">Email address *</label>
                    <input
                      id="email"
                      className={`app-input ${errors.email ? 'has-error' : ''}`}
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
                      required
                      {...fieldProps('email')}
                    />
                    <FieldError id="email-error" message={errors.email} />
                  </div>
                </div>

                <div className="app-grid-2">
                  <div className="app-field-group">
                    <label htmlFor="country">Country (optional)</label>
                    <input
                      id="country"
                      className="app-input"
                      type="text"
                      autoComplete="country-name"
                      maxLength={80}
                      placeholder="e.g. Nigeria"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="city">City (optional)</label>
                    <input
                      id="city"
                      className="app-input"
                      type="text"
                      autoComplete="address-level2"
                      maxLength={80}
                      placeholder="e.g. Lagos"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="app-grid-2">

                  <div className="app-field-group">
                    <label htmlFor="links">Website or relevant links (optional)</label>
                    <input
                      id="links"
                      className={`app-input ${errors.links ? 'has-error' : ''}`}
                      type="text"
                      placeholder="https://..."
                      value={links}
                      onChange={(e) => { setLinks(e.target.value); clearError('links'); }}
                      {...fieldProps('links')}
                    />
                    <FieldError id="links-error" message={errors.links} />
                  </div>
                </div>

                {/* Attachment */}
                <div className="app-field-group">
                  <label htmlFor="attachment">
                    {(ATTACHMENT_FIELD[activePath] || ATTACHMENT_FIELD.founder).label}
                  </label>
                  <p className="app-field-hint">
                    {(ATTACHMENT_FIELD[activePath] || ATTACHMENT_FIELD.founder).help} {ATTACHMENT_HINT}
                  </p>
                  <input
                    id="attachment"
                    className={`app-input ${errors.attachment ? 'has-error' : ''}`}
                    type="file"
                    accept={ATTACHMENT_ACCEPT}
                    onChange={(e) => { setAttachment(e.target.files?.[0] || null); clearError('attachment'); }}
                    {...fieldProps('attachment')}
                  />
                  <FieldError id="attachment-error" message={errors.attachment} />
                </div>

                {/* Consent */}
                <label className="app-consent-row">
                  <input
                    type="checkbox"
                    checked={consentToContact}
                    onChange={(e) => { setConsentToContact(e.target.checked); clearError('consentToContact'); }}
                    required
                    {...fieldProps('consentToContact')}
                  />
                  <span>
                    I consent to Ighodalo Labs contacting me about this submission. I have read the <Link href="/privacy">privacy policy</Link>.
                  </span>
                </label>
                <FieldError id="consentToContact-error" message={errors.consentToContact} />

                {/* Honeypot hidden input */}
                <div className="honeypot" aria-hidden="true">
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Turnstile */}
                <TurnstileWidget
                  siteKey={turnstileSiteKey}
                  action={`apply_${activePath}`}
                  onToken={onTurnstileToken}
                  onExpire={onTurnstileExpire}
                  widgetIdRef={turnstileWidgetIdRef}
                />
              </fieldset>

              {status.message && (
                <div className={`app-status-box ${status.state}`} role={status.state === 'error' ? 'alert' : 'status'}>
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="app-submit-btn"
                disabled={status.state === 'submitting'}
              >
                {status.state === 'submitting'
                  ? (activePath === 'founder'
                    ? (isPre ? 'Registering interest...' : 'Submitting application...')
                    : 'Joining Builders Network...')
                  : (activePath === 'founder'
                    ? intakeCopy.founderSubmitButton
                    : 'Join the Builders Network')}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
