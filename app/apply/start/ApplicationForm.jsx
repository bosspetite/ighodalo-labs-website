'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import useIntakeSubmission from '../../components/useIntakeSubmission';
import {
  APPLICATION_PATHS,
  ATTACHMENT_ACCEPT,
  ATTACHMENT_HINT,
  AVAILABILITY_OPTIONS as availabilityOptions,
  BUILDER_CAPABILITIES as builderCapabilities,
  COMMUNITY_CATEGORIES,
  ENTRY_STATES as entryStates,
  EXPERIENCE_LEVELS as experienceLevels,
  NEXT_STEPS,
  PATHWAY_LABELS
} from '../../../lib/intake-schema.mjs';

const ROUTE_BRIEFS = {
  founder: {
    title: 'Working with the Studio',
    points: [
      ['What it means', 'We work alongside you with builders, shared infrastructure and hands-on execution shaped around what your venture needs. This is not a funding application. Capital is one possible pathway later, where the evidence supports it.'],
      ['What we expect', 'Honest context, real commitment to the venture, and a willingness to test it against customer evidence. Evidence decides whether a venture continues, changes course or stops.'],
      ['After you apply', 'We review every application ourselves and email you if there may be a fit.']
    ]
  },
  builder: {
    title: 'How the Builder Pool works',
    points: [
      ['The Builder Pool', 'Applying adds your capability, experience and availability to the pool we review when ventures need hands-on contributors.'],
      ['Not employment', 'Applying is not an application for employment with Ighodalo Labs, and joining the pool does not guarantee work.'],
      ['Venture Pods', 'When a venture needs what you bring, we may invite you into that venture’s Pod. A Pod is built around the venture, and any role, terms and time commitment are agreed for that venture.']
    ]
  },
  community: {
    title: 'Who this route is for',
    points: [
      ['For', 'Communities, organisations, specialist networks and distribution partners who want to strengthen ventures built with the Studio.'],
      ['Meaningful contributions', 'Builder talent, sector expertise, customer or distribution access, operational support, venture opportunities, and connections to capital or programmes where they fit a venture.'],
      ['After you submit', 'We review what you bring and contact you if there is a practical way to work together.']
    ]
  }
};

const FieldError = ({ id, message }) => (message ? <p className="app-error-msg" id={id} role="alert">{message}</p> : null);

export default function ApplicationForm({ initialPath = 'founder', turnstileSiteKey = '' }) {
  const [activePath, setActivePath] = useState(initialPath);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [links, setLinks] = useState('');
  const [consentToContact, setConsentToContact] = useState(false);

  // Founder specific
  const [description, setDescription] = useState('');
  const [selectedEntryState, setSelectedEntryState] = useState('Idea');
  const [customEntryState, setCustomEntryState] = useState('');
  const [operatingContext, setOperatingContext] = useState('');
  const [evidence, setEvidence] = useState('');

  // Builder specific
  const [primaryCapability, setPrimaryCapability] = useState('Full-Stack Systems');
  const [experience, setExperience] = useState('Experienced, 3 to 5 years');
  const [availability, setAvailability] = useState('Part-time, 6 to 15 hours / week');
  const [portfolioLinks, setPortfolioLinks] = useState('');

  // Community specific
  const [communityName, setCommunityName] = useState('');
  const [communityCategory, setCommunityCategory] = useState('operations');
  const [communityDescription, setCommunityDescription] = useState('');

  // General form states
  const [attachment, setAttachment] = useState(null);
  const [honeypot, setHoneypot] = useState('');
  const successRef = useRef(null);
  const { status, errors, result, clearError, submit } = useIntakeSubmission({ endpoint: '/api/applications', allowedPaths: APPLICATION_PATHS, turnstileSiteKey });

  useEffect(() => {
    setActivePath(initialPath);
  }, [initialPath]);

  const isSuccess = status.state === 'success' && result;

  useEffect(() => {
    if (isSuccess) successRef.current?.focus();
  }, [isSuccess]);

  function handleSubmit(event) {
    event.preventDefault();
    const values = { path: activePath, fullName, email, location, links, consentToContact };
    if (activePath === 'founder') {
      const entryState = selectedEntryState === 'Other'
        ? (customEntryState.trim() ? `Other: ${customEntryState.trim().slice(0, 32)}` : 'Other')
        : selectedEntryState;
      Object.assign(values, { description, entryState, operatingContext, evidence });
    } else if (activePath === 'builder') {
      Object.assign(values, { primaryCapability, experience, availability, portfolioLinks });
    } else if (activePath === 'community') {
      Object.assign(values, { communityName, category: communityCategory, communityDescription });
    }
    submit({ values, attachment, honeypot });
  }

  const fieldProps = name => ({
    'data-field': name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined
  });
  const brief = ROUTE_BRIEFS[activePath];
  const pathLabel = PATHWAY_LABELS[activePath];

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
          color: var(--gold, #B8933F);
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
          color: var(--gold, #B8933F);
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

        /* Custom Entry State Selector (Custom Radio Chips) */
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
          background: #FAF9F6;
          border: 1px solid var(--line, #E2E0DA);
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
          background: #FFFFFF;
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
          border: 2px solid #A4ACA8;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .app-entry-chip.is-selected .app-chip-radio-circle {
          border-color: var(--gold, #B8933F);
          background: var(--gold, #B8933F);
        }

        .app-chip-label {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.01em;
        }

        /* Animated Custom Entry Input */
        .app-custom-entry-box {
          margin-top: 12px;
          padding: 16px;
          background: #FAF9F6;
          border-left: 3px solid var(--gold, #B8933F);
          border-radius: 0 3px 3px 0;
          animation: appFadeIn 0.25s ease;
        }

        @keyframes appFadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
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
          color: #7A7D84;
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
          border: 1px solid var(--line, #E2E0DA);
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

        /* Route Brief (Milestone 2) */
        .app-route-brief {
          margin: 0 0 36px;
          padding: 18px 20px;
          background: #FAF9F6;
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

        /* Confirmation (Milestone 2) */
        .app-success-box:focus {
          outline: none;
        }

        .app-reference {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 14px 28px;
          background: #FAF9F6;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 3px;
        }

        .app-reference span {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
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
        {/* Main Form or Submission Result */}
        <div className="app-form-card">
          <div className="app-path-header-row">
            <span className="app-path-badge-text">
              {activePath === 'founder' ? 'Founder Application' : activePath === 'builder' ? 'Builder Application' : 'Community & Partnership'}
            </span>
            <Link href="/apply" className="app-path-switch-link">
              View all pathways <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {isSuccess ? (
            <div className="app-success-box" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
              <div className="app-success-icon" aria-hidden="true">✓</div>
              <h2 className="app-success-title">Application received.</h2>
              <p className="app-success-msg">
                Thank you{fullName.trim() ? `, ${fullName.trim().split(' ')[0]}` : ''}. Your {pathLabel} application is safely with the Ighodalo Labs team.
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
                  {NEXT_STEPS[activePath].map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <p className="app-success-msg">
                {result.acknowledgementPending
                  ? 'We could not send your confirmation email just now, but your application is stored. Keep this reference and quote it if you write to hello@ighodalolabs.com.'
                  : `A confirmation email with this reference is on its way to ${email.trim()}. If it does not arrive, check your spam folder or write to hello@ighodalolabs.com quoting your reference.`}
              </p>
              <Link className="button button-primary" href="/">Return to homepage ↗</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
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

                    {selectedEntryState === 'Other' && (
                      <div className="app-custom-entry-box">
                        <label htmlFor="customEntryInput">Tell us where you are:</label>
                        <input
                          id="customEntryInput"
                          className="app-input"
                          type="text"
                          maxLength={32}
                          placeholder="e.g. Stealth pre-seed, corporate spinout, joint venture..."
                          value={customEntryState}
                          onChange={(e) => { setCustomEntryState(e.target.value); clearError('entryState'); }}
                        />
                      </div>
                    )}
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
                </fieldset>
              )}

              {/* Community Section */}
              {activePath === 'community' && (
                <fieldset className="app-fieldset">
                  <legend className="app-legend">Your community or team</legend>

                  <div className="app-field-group">
                    <label htmlFor="communityName">Community or organization name *</label>
                    <input
                      id="communityName"
                      className={`app-input ${errors.communityName ? 'has-error' : ''}`}
                      type="text"
                      maxLength={160}
                      value={communityName}
                      onChange={(e) => { setCommunityName(e.target.value); clearError('communityName'); }}
                      placeholder="e.g. Lagos Founders Circle, HealthTech Alliance"
                      {...fieldProps('communityName')}
                    />
                    <FieldError id="communityName-error" message={errors.communityName} />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="communityCategory">What do you bring? *</label>
                    <select
                      id="communityCategory"
                      className={`app-input ${errors.category ? 'has-error' : ''}`}
                      value={communityCategory}
                      onChange={(e) => { setCommunityCategory(e.target.value); clearError('category'); }}
                      {...fieldProps('category')}
                    >
                      {COMMUNITY_CATEGORIES.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                    <FieldError id="category-error" message={errors.category} />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="communityDescription">Detailed description *</label>
                    <textarea
                      id="communityDescription"
                      className={`app-textarea ${errors.communityDescription ? 'has-error' : ''}`}
                      rows={4}
                      maxLength={2000}
                      placeholder="Describe your community or organisation, what you could contribute, and how we could work together."
                      value={communityDescription}
                      onChange={(e) => { setCommunityDescription(e.target.value); clearError('communityDescription'); }}
                      {...fieldProps('communityDescription')}
                    />
                    <FieldError id="communityDescription-error" message={errors.communityDescription} />
                  </div>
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
                    <label htmlFor="location">Location (optional)</label>
                    <input
                      id="location"
                      className="app-input"
                      type="text"
                      autoComplete="country-name"
                      maxLength={160}
                      placeholder="e.g. Lagos, Nigeria / Nairobi, Kenya / Remote"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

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
                  <label htmlFor="attachment">Supporting deck or notes (optional)</label>
                  <p className="app-field-hint">{ATTACHMENT_HINT}</p>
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
                    I consent to Ighodalo Labs contacting me about this application. I have read the <Link href="/privacy">privacy policy</Link>.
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
                {turnstileSiteKey ? (
                  <>
                    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
                    <div
                      className="cf-turnstile"
                      data-sitekey={turnstileSiteKey}
                      data-callback="onIghodaloTurnstile"
                      data-expired-callback="onIghodaloTurnstileExpired"
                    />
                  </>
                ) : null}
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
                {status.state === 'submitting' ? 'Submitting Application...' : `Submit ${activePath === 'founder' ? 'Founder' : activePath === 'builder' ? 'Builder' : 'Community'} Application`}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
