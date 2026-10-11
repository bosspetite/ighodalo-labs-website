'use client';

import React, { useState, useId } from 'react';
import Image from 'next/image';

const cases = [
  {
    id: 'fintech-risk',
    num: '01',
    category: 'Financial Technology',
    headline: 'A risk layer for active traders.',
    summary: 'Building and validating a product designed to make trading risk visible and help enforce user defined risk rules before exposure compounds.',
    status: 'Developing and validating the product',
    image: '/images/next-company-technology.jpg',
    imageAlt: 'Software developer and technical operator working with multimonitor systems in a technology workspace',
    operationalFocus: [
      'Real time account and position monitoring',
      'Automated enforcement of trader defined risk parameters',
      'Auditable event logging and Telegram alerts',
      'Architecture built to expand across electronic trading platforms'
    ],
    visualHighlights: [
      { label: 'Risk Engine', val: 'Automated enforcement' },
      { label: 'Execution Pilot', val: 'Connector integration' },
      { label: 'Current State', val: 'Active validation' }
    ]
  },
  {
    id: 'services-operations',
    num: '02',
    category: 'Services & Operations',
    headline: 'A professional cleaning company.',
    summary: 'Building a more reliable professional cleaning service around trained supply, consistent delivery, and repeatable operations.',
    status: 'Testing paid demand, unit economics, and cleaner operations in a first city',
    image: '/images/lagos-strategy-final.jpg',
    imageAlt: 'Operational team collaborating on process workflows and service standards in Lagos',
    operationalFocus: [
      'Testing initial paid demand for residential and move related cleaning',
      'Structured operational training and runbooks for cleaners',
      'Standardized service delivery and quality verification workflows',
      'Validating viable unit economics and cleaner supply density'
    ],
    visualHighlights: [
      { label: 'Proof Market', val: 'First city pilot' },
      { label: 'Maturity', val: 'First paid delivery' },
      { label: 'Current State', val: 'Demand & unit testing' }
    ]
  }
];

export default function EvidenceShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionId = useId();
  const current = cases[activeIdx];

  const goNext = () => setActiveIdx((prev) => (prev + 1) % cases.length);
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + cases.length) % cases.length);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      className="es-section"
      id="evidence-of-execution"
      aria-label="Evidence of Execution: What the work looks like"
    >
      <style>{`
        .es-section {
          background-color: var(--white, #FFFFFF);
          padding: 100px 0 110px;
          border-top: 1px solid var(--line, #E2E0DA);
          position: relative;
        }

        .es-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* Section Header */
        .es-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          gap: 24px;
          flex-wrap: wrap;
        }

        .es-header-left {
          max-width: 640px;
        }

        .es-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .es-title {
          font: 700 clamp(32px, 3.8vw, 44px)/1.1 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0 0 10px;
        }

        .es-subtitle {
          font-size: 16px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Controls / Tabs in Header */
        .es-header-controls {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .es-tabs {
          display: flex;
          gap: 6px;
          background: #FAF9F6;
          padding: 4px;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
        }

        .es-tab-btn {
          font: 600 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          color: var(--graphite, #3B3F46);
          background: transparent;
          border: none;
          padding: 8px 14px;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .es-tab-btn:hover {
          color: var(--forest, #183A37);
        }

        .es-tab-btn.is-active {
          background: var(--forest, #183A37);
          color: #FFFFFF;
        }

        .es-arrow-btns {
          display: flex;
          gap: 6px;
        }

        .es-arrow-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          font-size: 15px;
          color: var(--forest, #183A37);
          cursor: pointer;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .es-arrow-btn:hover {
          border-color: var(--forest, #183A37);
          background: #FAF9F6;
        }

        /* Showcase Card Stage */
        .es-showcase-stage {
          background: #FAF9F6;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          overflow: hidden;
          box-sizing: border-box;
          min-height: 520px;
        }

        /* Media Column */
        .es-media-col {
          position: relative;
          min-height: 360px;
          background: #183A37;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .es-media-img {
          object-fit: cover;
          object-position: center;
          opacity: 0.88;
          transition: opacity 0.4s ease;
        }

        .es-media-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(24,58,55,0.1) 0%, rgba(24,58,55,0.7) 100%);
          pointer-events: none;
        }

        .es-media-card {
          position: relative;
          z-index: 2;
          margin: 20px;
          padding: 16px 20px;
          background: rgba(24, 58, 55, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(226, 224, 218, 0.25);
          border-radius: 2px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        .es-pill-metric {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .es-pill-label {
          font: 500 10px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .es-pill-val {
          font: 600 12px/1.2 'Space Grotesk', sans-serif;
          color: #FFFFFF;
        }

        /* Narrative Column */
        .es-story-col {
          padding: 44px 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #FAF9F6;
          box-sizing: border-box;
        }

        .es-story-top {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .es-story-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .es-case-category {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .es-case-counter {
          font: 600 12px/1 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
        }

        .es-case-headline {
          font: 700 clamp(24px, 2.5vw, 30px)/1.2 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .es-case-summary {
          font-size: 15px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Operational List */
        .es-focus-block {
          margin-top: 14px;
          padding-top: 18px;
          border-top: 1px solid var(--line, #E2E0DA);
        }

        .es-focus-title {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          margin-bottom: 12px;
        }

        .es-focus-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .es-focus-item {
          font-size: 13.5px;
          line-height: 1.45;
          color: var(--graphite, #3B3F46);
          display: flex;
          align-items: baseline;
          gap: 10px;
        }

        .es-focus-dot {
          width: 5px;
          height: 5px;
          background: var(--gold, #B8933F);
          border-radius: 1px;
          flex-shrink: 0;
        }

        /* Story Footer Status */
        .es-story-footer {
          margin-top: 24px;
          padding-top: 18px;
          border-top: 1px solid var(--line, #E2E0DA);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .es-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          background: #FFFFFF;
          border: 1px solid var(--line, #E2E0DA);
          padding: 6px 12px;
          border-radius: 2px;
        }

        .es-status-indicator {
          width: 6px;
          height: 6px;
          background: var(--gold, #B8933F);
          border-radius: 1px;
        }

        .es-anonymity-note {
          font: 400 11px/1.3 'Space Grotesk', sans-serif;
          color: #7A7D84;
          font-style: italic;
        }

        /* Mobile Strict Hardening */
        @media (max-width: 900px) {
          .es-showcase-stage {
            grid-template-columns: 1fr;
          }

          .es-story-col {
            padding: 30px 24px;
          }

          .es-media-col {
            min-height: 260px;
          }

          .es-media-card {
            grid-template-columns: 1fr 1fr;
            margin: 14px;
            padding: 12px 14px;
          }

          .es-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .es-header-controls {
            width: 100%;
            justify-content: space-between;
          }
        }

        @media (max-width: 600px) {
          .es-section {
            padding: 70px 0 80px;
          }

          .es-story-col {
            padding: 24px 18px;
          }

          .es-media-card {
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .es-tabs {
            width: 100%;
          }

          .es-tab-btn {
            flex: 1;
            text-align: center;
            padding: 8px 6px;
            font-size: 11px;
          }
        }
      `}</style>

      <div className="es-shell">
        <div className="es-header">
          <div className="es-header-left">
            <p className="es-eyebrow">In Practice</p>
            <h2 className="es-title">What the work looks like.</h2>
            <p className="es-subtitle">
              Real ventures built and strengthened through constraint led Pod execution.
            </p>
          </div>

          <div className="es-header-controls" tabIndex={0} onKeyDown={handleKeyDown}>
            <div className="es-tabs" role="tablist" aria-label="Evidence case studies">
              {cases.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={activeIdx === i}
                  aria-controls={`case-panel-${c.id}`}
                  className={`es-tab-btn ${activeIdx === i ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                >
                  {c.num} {c.category}
                </button>
              ))}
            </div>

            <div className="es-arrow-btns">
              <button
                type="button"
                className="es-arrow-btn"
                onClick={goPrev}
                aria-label="Previous case study"
              >
                ←
              </button>
              <button
                type="button"
                className="es-arrow-btn"
                onClick={goNext}
                aria-label="Next case study"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Showcase Presentation */}
        <div
          className="es-showcase-stage"
          role="tabpanel"
          id={`case-panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
        >
          {/* Media Presentation */}
          <div className="es-media-col">
            <Image
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              fill
              className="es-media-img"
              sizes="(max-width: 900px) 100vw, 55vw"
              priority
              loading="eager"
            />
            <div className="es-media-overlay" aria-hidden="true" />
            <div className="es-media-card">
              {current.visualHighlights.map((vh) => (
                <div key={vh.label} className="es-pill-metric">
                  <span className="es-pill-label">{vh.label}</span>
                  <span className="es-pill-val">{vh.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Narrative Presentation */}
          <div className="es-story-col">
            <div className="es-story-top">
              <div className="es-story-meta">
                <span className="es-case-category">{current.category}</span>
                <span className="es-case-counter">
                  {current.num} / 0{cases.length}
                </span>
              </div>

              <h3 className="es-case-headline">{current.headline}</h3>

              <p className="es-case-summary">{current.summary}</p>

              <div className="es-focus-block">
                <div className="es-focus-title">Core Operating Activities</div>
                <ul className="es-focus-list">
                  {current.operationalFocus.map((focus) => (
                    <li key={focus} className="es-focus-item">
                      <span className="es-focus-dot" aria-hidden="true" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="es-story-footer">
              <div className="es-status-badge">
                <span className="es-status-indicator" aria-hidden="true" />
                <span>{current.status}</span>
              </div>
              <span className="es-anonymity-note">
                Anonymized studio venture record
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
