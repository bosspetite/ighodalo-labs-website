'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const entryStates = [
  'Idea',
  'Opportunity',
  'Prototype',
  'Product',
  'Early venture',
  'Existing business',
  'Operating company',
  'Customers or revenue',
  'Other'
];

const builderCapabilities = [
  'Product Architecture',
  'Full-Stack Systems',
  'Interface & Design',
  'AI & Data Systems',
  'Growth Operations',
  'Commercial Strategy',
  'Operations & Finance',
  'Legal & Governance'
];

const experienceLevels = [
  'Early career, 1 to 2 years',
  'Experienced, 3 to 5 years',
  'Senior, 6 to 9 years',
  'Principal / Lead, 10+ years'
];

const availabilityOptions = [
  'Flexible, up to 5 hours / week',
  'Part-time, 6 to 15 hours / week',
  'Substantial, 16 to 30 hours / week',
  'Full-time venture dedication'
];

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
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [turnstileToken, setTurnstileToken] = useState('');
  const idempotencyKey = useRef(globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    window.onIghodaloTurnstile = (token) => setTurnstileToken(token);
    window.onIghodaloTurnstileExpired = () => setTurnstileToken('');
    return () => {
      delete window.onIghodaloTurnstile;
      delete window.onIghodaloTurnstileExpired;
    };
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (status.state === 'submitting') return;

    setStatus({ state: 'submitting', message: 'Submitting your application...' });
    setErrors({});

    const computedEntryState = selectedEntryState === 'Other'
      ? (customEntryState.trim() ? `Other: ${customEntryState.trim().slice(0, 32)}` : 'Other')
      : selectedEntryState;

    const data = new FormData();
    data.set('path', activePath);
    data.set('fullName', fullName);
    data.set('email', email);
    data.set('location', location);
    data.set('links', links);
    data.set('consentToContact', consentToContact ? 'true' : 'false');
    data.set('companyWebsite', honeypot);
    data.set('turnstileToken', turnstileToken);

    if (activePath === 'founder') {
      data.set('description', description);
      data.set('entryState', computedEntryState);
      data.set('operatingContext', operatingContext);
      data.set('evidence', evidence);
    } else if (activePath === 'builder') {
      data.set('primaryCapability', primaryCapability);
      data.set('experience', experience);
      data.set('availability', availability);
      data.set('portfolioLinks', portfolioLinks || links);
    } else if (activePath === 'community') {
      data.set('communityName', communityName);
      data.set('category', communityCategory);
      data.set('communityDescription', communityDescription);
    }

    if (attachment) {
      data.set('attachment', attachment);
    }

    try {
      const result = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey.current },
        body: data
      });
      const body = await result.json().catch(() => ({}));
      if (!result.ok) {
        setErrors(body.errors || {});
        setStatus({
          state: 'error',
          message: body.message || 'We could not complete your application. Please check the marked fields and try again.'
        });
        return;
      }
      setStatus({
        state: body.notificationPending ? 'stored-warning' : 'success',
        message: body.message || 'Application received successfully.'
      });
    } catch {
      setStatus({
        state: 'error',
        message: 'Network connection was interrupted. Your entries have been kept. Please try submitting again.'
      });
    }
  }

  const isSuccess = status.state === 'success' || status.state === 'stored-warning';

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

        /* Top Pathway Switcher (Quiet, understated tabs) */
        .app-path-switcher {
          display: flex;
          gap: 12px;
          margin-bottom: 40px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          padding-bottom: 16px;
          flex-wrap: wrap;
        }

        .app-path-tab {
          background: transparent;
          border: none;
          font: 600 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7A7D84;
          cursor: pointer;
          padding: 8px 12px;
          border-radius: 2px;
          transition: all 0.2s ease;
        }

        .app-path-tab:hover {
          color: var(--forest, #183A37);
        }

        .app-path-tab.is-active {
          color: var(--forest, #183A37);
          background: #FFFFFF;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }

        /* Header Card */
        .app-flow-header {
          background: #FFFFFF;
          border-radius: 4px;
          padding: 40px;
          box-shadow: 0 4px 20px rgba(24, 58, 55, 0.04);
          margin-bottom: 32px;
        }

        @media (max-width: 600px) {
          .app-flow-header {
            padding: 28px 20px;
          }
        }

        .app-flow-eyebrow {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .app-flow-title {
          font: 700 clamp(28px, 3.8vw, 44px)/1.12 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0 0 14px;
        }

        .app-flow-reassurance {
          font-size: clamp(15px, 1.6vw, 17px);
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
          max-width: 680px;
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
      `}</style>

      <div className="app-flow-shell">
        {/* Pathway Switcher Tabs */}
        <nav className="app-path-switcher" aria-label="Application paths">
          <button
            type="button"
            className={`app-path-tab ${activePath === 'founder' ? 'is-active' : ''}`}
            onClick={() => { setActivePath('founder'); setErrors({}); }}
          >
            Founder Application
          </button>
          <button
            type="button"
            className={`app-path-tab ${activePath === 'builder' ? 'is-active' : ''}`}
            onClick={() => { setActivePath('builder'); setErrors({}); }}
          >
            Builder Application
          </button>
          <button
            type="button"
            className={`app-path-tab ${activePath === 'community' ? 'is-active' : ''}`}
            onClick={() => { setActivePath('community'); setErrors({}); }}
          >
            Community & Partnership
          </button>
        </nav>

        {/* Dynamic Header Card */}
        <div className="app-flow-header">
          {activePath === 'founder' && (
            <div>
              <p className="app-flow-eyebrow">Founder Application</p>
              <h1 className="app-flow-title">We&apos;d love to know what you&apos;re building.</h1>
              <p className="app-flow-reassurance">
                Feel free to give us as much information as you can. The more context you share, the better we can understand you and the project, venture, or company you&apos;re building.
              </p>
            </div>
          )}

          {activePath === 'builder' && (
            <div>
              <p className="app-flow-eyebrow">Builder Application</p>
              <h1 className="app-flow-title">Build with Ighodalo Labs.</h1>
              <p className="app-flow-reassurance">
                We work with experienced engineers, designers, product architects, and commercial operators who want to build practical ventures from the inside.
              </p>
            </div>
          )}

          {activePath === 'community' && (
            <div>
              <p className="app-flow-eyebrow">Community & Partnership</p>
              <h1 className="app-flow-title">Partner with Ighodalo Labs.</h1>
              <p className="app-flow-reassurance">
                We collaborate with talent ecosystems, domain specialists, and distribution partners across Africa to support company building.
              </p>
            </div>
          )}
        </div>

        {/* Main Form or Submission Result */}
        <div className="app-form-card">
          {isSuccess ? (
            <div className="app-success-box" role="status">
              <div className="app-success-icon">✓</div>
              <h2 className="app-success-title">Thank you for reaching out.</h2>
              <p className="app-success-msg">{status.message}</p>
              <Link className="button button-primary" href="/">Return to homepage ↗</Link>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {/* Founder Section */}
              {activePath === 'founder' && (
                <fieldset className="app-fieldset">
                  <legend className="app-legend">Where you are</legend>

                  <div className="app-field-group">
                    <label>Which of these best describes where you are today?</label>
                    <div className="app-entry-grid" role="radiogroup" aria-label="Current entry state">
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
                            onClick={() => setSelectedEntryState(state)}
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
                          maxLength={40}
                          placeholder="e.g. Stealth pre-seed, corporate spinout, joint venture..."
                          value={customEntryState}
                          onChange={(e) => setCustomEntryState(e.target.value)}
                        />
                      </div>
                    )}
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
                      onChange={(e) => { setDescription(e.target.value); setErrors(prev => ({ ...prev, description: undefined })); }}
                      required
                    />
                    {errors.description && <p className="app-error-msg">{errors.description}</p>}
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
                    <label>Primary capability *</label>
                    <div className="app-entry-grid" role="radiogroup" aria-label="Primary capability">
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
                            onClick={() => setPrimaryCapability(cap)}
                          >
                            <span className="app-chip-radio-circle" />
                            <span className="app-chip-label">{cap}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="app-grid-2">
                    <div className="app-field-group">
                      <label htmlFor="builderExperience">Experience level *</label>
                      <select
                        id="builderExperience"
                        className="app-input"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                      >
                        {experienceLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>{lvl}</option>
                        ))}
                      </select>
                    </div>

                    <div className="app-field-group">
                      <label htmlFor="builderAvailability">Weekly availability *</label>
                      <select
                        id="builderAvailability"
                        className="app-input"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                      >
                        {availabilityOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="portfolioLinks">Portfolio, GitHub, or previous work links (optional)</label>
                    <p className="app-field-hint">One complete web address per line.</p>
                    <textarea
                      id="portfolioLinks"
                      className="app-textarea"
                      rows={3}
                      placeholder="https://github.com/yourhandle&#10;https://yourportfolio.com"
                      value={portfolioLinks}
                      onChange={(e) => setPortfolioLinks(e.target.value)}
                    />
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
                      className="app-input"
                      type="text"
                      maxLength={160}
                      value={communityName}
                      onChange={(e) => setCommunityName(e.target.value)}
                      placeholder="e.g. Lagos Founders Circle, HealthTech Alliance"
                    />
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="communityCategory">What do you bring? *</label>
                    <select
                      id="communityCategory"
                      className="app-input"
                      value={communityCategory}
                      onChange={(e) => setCommunityCategory(e.target.value)}
                    >
                      <option value="operations">Operational & advisory network</option>
                      <option value="distribution">Distribution & commercial access</option>
                      <option value="talent">Builder & engineering talent</option>
                      <option value="sector expertise">Industry domain expertise</option>
                      <option value="capital / network">Strategic investor network</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="app-field-group">
                    <label htmlFor="communityDescription">Detailed description *</label>
                    <textarea
                      id="communityDescription"
                      className="app-textarea"
                      rows={4}
                      maxLength={2000}
                      placeholder="Describe your community, organization, and how we could partner effectively."
                      value={communityDescription}
                      onChange={(e) => setCommunityDescription(e.target.value)}
                    />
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
                      onChange={(e) => { setFullName(e.target.value); setErrors(prev => ({ ...prev, fullName: undefined })); }}
                      required
                    />
                    {errors.fullName && <p className="app-error-msg">{errors.fullName}</p>}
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
                      onChange={(e) => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: undefined })); }}
                      required
                    />
                    {errors.email && <p className="app-error-msg">{errors.email}</p>}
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
                      onChange={(e) => { setLinks(e.target.value); setErrors(prev => ({ ...prev, links: undefined })); }}
                    />
                    {errors.links && <p className="app-error-msg">{errors.links}</p>}
                  </div>
                </div>

                {/* Attachment */}
                <div className="app-field-group">
                  <label htmlFor="attachment">Supporting deck or notes (optional)</label>
                  <p className="app-field-hint">PDF, DOC, DOCX, PNG, or JPG. Maximum 10 MB.</p>
                  <input
                    id="attachment"
                    className="app-input"
                    type="file"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/png,image/jpeg,image/webp"
                    onChange={(e) => { setAttachment(e.target.files?.[0] || null); setErrors(prev => ({ ...prev, attachment: undefined })); }}
                  />
                  {errors.attachment && <p className="app-error-msg">{errors.attachment}</p>}
                </div>

                {/* Consent */}
                <label className="app-consent-row">
                  <input
                    type="checkbox"
                    checked={consentToContact}
                    onChange={(e) => { setConsentToContact(e.target.checked); setErrors(prev => ({ ...prev, consentToContact: undefined })); }}
                    required
                  />
                  <span>
                    I consent to Ighodalo Labs contacting me about this application. I have read the <Link href="/privacy">privacy policy</Link>.
                  </span>
                </label>
                {errors.consentToContact && <p className="app-error-msg">{errors.consentToContact}</p>}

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
                <div className={`app-status-box ${status.state}`}>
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
