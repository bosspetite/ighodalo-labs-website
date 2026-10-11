'use client';

import React, { useState, useId } from 'react';

const allCapabilities = [
  'Product',
  'Engineering',
  'Design',
  'AI & Data',
  'Operations',
  'Growth',
  'Sales',
  'Finance',
  'Research',
  'Governance',
  'Legal',
  'Distribution',
  'Sector Expertise'
];

const constraintExamples = [
  {
    id: 'product-delivery',
    label: 'Product & Delivery',
    tagline: 'Technical systems and user experience',
    summary: 'When the bottleneck is building, validating, or deploying core software and interface systems.',
    activeCapabilities: ['Product', 'Engineering', 'Design', 'AI & Data'],
    outcome: 'Functional software, validated MVP architecture, and reliable technical foundations.'
  },
  {
    id: 'market-distribution',
    label: 'Market & Distribution',
    tagline: 'Customer access and commercial traction',
    summary: 'When the bottleneck is getting the product into real customer hands and discovering repeatable channels.',
    activeCapabilities: ['Growth', 'Sales', 'Distribution', 'Research'],
    outcome: 'Direct customer discovery, verified sales pipeline, and repeatable distribution channels.'
  },
  {
    id: 'operations-structure',
    label: 'Operations & Structure',
    tagline: 'Operating rhythm and legal resilience',
    summary: 'When the bottleneck is governance, unit economics, regulatory positioning, and operating discipline.',
    activeCapabilities: ['Operations', 'Finance', 'Governance', 'Legal'],
    outcome: 'Clear unit economics, regulatory compliance, auditable records, and sustainable operations.'
  }
];

export default function VenturePod() {
  const [selectedConstraint, setSelectedConstraint] = useState(0);
  const current = constraintExamples[selectedConstraint];
  const sectionId = useId();

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedConstraint((index + 1) % constraintExamples.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedConstraint((index - 1 + constraintExamples.length) % constraintExamples.length);
    }
  };

  return (
    <div className="vp-root" id={`vp-${sectionId}`}>
      <style>{`
        .vp-root {
          width: 100%;
          color: var(--ink, #1C1C1C);
          position: relative;
        }

        /* Top Bar / Split Layout */
        .vp-layout {
          display: grid;
          grid-template-columns: 1.05fr 1.35fr;
          gap: 48px;
          align-items: start;
        }

        @media (max-width: 960px) {
          .vp-layout {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        /* Left Column: Context & Controls */
        .vp-context {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .vp-definition-box {
          padding: 24px;
          background: #FAF9F6;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
        }

        .vp-def-label {
          font: 500 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin-bottom: 8px;
        }

        .vp-def-text {
          font-size: 15px;
          line-height: 1.55;
          color: var(--forest, #183A37);
          margin: 0 0 14px;
        }

        .vp-scalable-unit {
          padding-top: 14px;
          border-top: 1px solid var(--line, #E2E0DA);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .vp-scalable-title {
          font: 600 12px/1.3 'Space Grotesk', sans-serif;
          letter-spacing: 0.06em;
          color: var(--forest, #183A37);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .vp-scalable-desc {
          font-size: 13px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Constraint Selector */
        .vp-selector-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .vp-selector-heading {
          font: 500 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--graphite, #3B3F46);
        }

        .vp-selector-tabs {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .vp-tab-btn {
          text-align: left;
          background: #FFFFFF;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          padding: 14px 18px;
          cursor: pointer;
          transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: inherit;
        }

        .vp-tab-btn:hover {
          border-color: var(--gold, #B8933F);
          background: #FAF9F6;
        }

        .vp-tab-btn.is-active {
          border-color: var(--forest, #183A37);
          background: var(--forest, #183A37);
          color: #FFFFFF;
        }

        .vp-tab-btn-title {
          font: 600 14px/1.3 'Space Grotesk', sans-serif;
          letter-spacing: 0.02em;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .vp-tab-num {
          font-size: 11px;
          color: var(--gold, #B8933F);
        }

        .vp-tab-btn.is-active .vp-tab-num {
          color: var(--gold, #B8933F);
        }

        .vp-tab-arrow {
          font-size: 14px;
          opacity: 0.6;
          transition: transform 0.2s ease;
        }

        .vp-tab-btn.is-active .vp-tab-arrow {
          opacity: 1;
          transform: translateX(3px);
        }

        .vp-selected-summary {
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
          padding: 12px 14px;
          background: #FAF9F6;
          border-left: 2px solid var(--gold, #B8933F);
          border-radius: 0 2px 2px 0;
          margin: 0;
        }

        /* Right Column: Visual Stage */
        .vp-stage-card {
          background: #FFFFFF;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          padding: 36px 32px;
          box-sizing: border-box;
          position: relative;
          min-height: 480px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* Hub Header: The Venture */
        .vp-hub {
          background: var(--warm, #F5F4F1);
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          padding: 20px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
          position: relative;
        }

        .vp-hub-lead {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .vp-hub-tag {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .vp-hub-name {
          font: 700 20px/1.2 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .vp-hub-constraint {
          text-align: right;
        }

        .vp-hub-constraint-label {
          font: 500 10px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--graphite, #3B3F46);
          margin-bottom: 4px;
        }

        .vp-hub-constraint-val {
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          background: #FFFFFF;
          padding: 4px 10px;
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
          display: inline-block;
        }

        /* Assembly Grid */
        .vp-assembly-body {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        /* Active Pod Section */
        .vp-active-block {
          background: #FAF9F6;
          border: 1px solid #EAE8E1;
          border-radius: 2px;
          padding: 22px 24px;
        }

        .vp-block-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .vp-block-title {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .vp-pulse-indicator {
          width: 7px;
          height: 7px;
          background-color: var(--gold, #B8933F);
          border-radius: 1px;
          display: inline-block;
        }

        .vp-active-count {
          font: 500 11px/1 'Space Grotesk', sans-serif;
          color: var(--graphite, #3B3F46);
        }

        .vp-active-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .vp-active-chip {
          background: var(--forest, #183A37);
          color: #FFFFFF;
          font: 600 13px/1.2 'Space Grotesk', sans-serif;
          padding: 10px 16px;
          border-radius: 2px;
          letter-spacing: 0.02em;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 1px 3px rgba(24, 58, 55, 0.08);
          animation: vpChipEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes vpChipEnter {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .vp-active-chip-dot {
          width: 5px;
          height: 5px;
          background: var(--gold, #B8933F);
          border-radius: 1px;
        }

        /* Available Pool Section */
        .vp-available-block {
          padding-top: 10px;
        }

        .vp-avail-header {
          font: 500 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--graphite, #3B3F46);
          margin-bottom: 12px;
        }

        .vp-avail-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .vp-avail-chip {
          background: #FFFFFF;
          color: #8C8F94;
          border: 1px solid #ECEAE4;
          font: 400 12px/1.2 'Space Grotesk', sans-serif;
          padding: 6px 12px;
          border-radius: 2px;
          transition: all 0.25s ease;
        }

        .vp-avail-chip.is-dormant {
          opacity: 0.55;
        }

        /* Bottom Operating System Anchor */
        .vp-stage-footer {
          margin-top: 28px;
          padding-top: 16px;
          border-top: 1px solid var(--line, #E2E0DA);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .vp-os-note {
          font-size: 12px;
          color: var(--graphite, #3B3F46);
          line-height: 1.4;
        }

        .vp-os-note strong {
          color: var(--forest, #183A37);
          font-weight: 600;
        }

        .vp-note-disclaimer {
          font: 400 11px/1.3 'Space Grotesk', sans-serif;
          color: #7A7D84;
          font-style: italic;
        }

        /* Mobile Strict Hardening */
        @media (max-width: 600px) {
          .vp-stage-card {
            padding: 24px 18px;
            min-height: auto;
          }

          .vp-hub {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding: 16px;
          }

          .vp-hub-constraint {
            text-align: left;
          }

          .vp-active-chips {
            gap: 8px;
          }

          .vp-active-chip {
            font-size: 12px;
            padding: 8px 12px;
          }

          .vp-avail-chips {
            gap: 6px;
          }

          .vp-avail-chip {
            font-size: 11px;
            padding: 5px 10px;
          }

          .vp-stage-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="vp-layout">
        {/* Left Column: Definition & Constraint Selection */}
        <div className="vp-context">
          <div className="vp-definition-box">
            <div className="vp-def-label">Canonical Pod Architecture</div>
            <p className="vp-def-text">
              A Venture Pod is the multidisciplinary execution unit assembled around what a particular venture needs to move forward. There is no mandatory fixed Pod structure. The team changes with the work.
            </p>
            <div className="vp-scalable-unit">
              <div className="vp-scalable-title">
                Venture Pod + Ighodalo Labs Operating System
              </div>
              <p className="vp-scalable-desc">
                The Pod serves as the venture founding execution unit, while the studio core provides shared infrastructure, coordination, operating standards, and governance support.
              </p>
            </div>
          </div>

          <div className="vp-selector-wrap" role="tablist" aria-label="Illustrative venture constraint examples">
            <div className="vp-selector-heading">Select Illustrative Constraint</div>
            <div className="vp-selector-tabs">
              {constraintExamples.map((item, idx) => {
                const isActive = selectedConstraint === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${item.id}`}
                    className={`vp-tab-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedConstraint(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                  >
                    <span className="vp-tab-btn-title">
                      <span className="vp-tab-num">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="vp-tab-arrow" aria-hidden="true">→</span>
                  </button>
                );
              })}
            </div>

            <p className="vp-selected-summary">
              {current.summary}
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Capability Assembly Around The Venture */}
        <div
          className="vp-stage-card"
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
        >
          {/* Central Hub: The Venture */}
          <div className="vp-hub">
            <div className="vp-hub-lead">
              <span className="vp-hub-tag">Execution Anchor</span>
              <h3 className="vp-hub-name">The Venture</h3>
            </div>
            <div className="vp-hub-constraint">
              <div className="vp-hub-constraint-label">Current Constraint</div>
              <span className="vp-hub-constraint-val">{current.label}</span>
            </div>
          </div>

          {/* Assembly Demonstration */}
          <div className="vp-assembly-body">
            {/* Active Multidisciplinary Pod */}
            <div className="vp-active-block">
              <div className="vp-block-header">
                <span className="vp-block-title">
                  <span className="vp-pulse-indicator" aria-hidden="true" />
                  Assembled Venture Pod
                </span>
                <span className="vp-active-count">
                  {current.activeCapabilities.length} capabilities active
                </span>
              </div>
              <div className="vp-active-chips" aria-label="Active Pod capabilities">
                {current.activeCapabilities.map((cap) => (
                  <div key={cap} className="vp-active-chip">
                    <span className="vp-active-chip-dot" aria-hidden="true" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Studio Capabilities Pool */}
            <div className="vp-available-block">
              <div className="vp-avail-header">Available Studio Capabilities</div>
              <div className="vp-avail-chips" aria-label="Available capabilities">
                {allCapabilities.map((cap) => {
                  const isActive = current.activeCapabilities.includes(cap);
                  return (
                    <span
                      key={cap}
                      className={`vp-avail-chip ${isActive ? 'is-dormant' : ''}`}
                      title={isActive ? `${cap} is currently active in the Pod` : `${cap} available for assembly`}
                    >
                      {cap}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer: Disclaimer & Studio OS Integration */}
          <div className="vp-stage-footer">
            <div className="vp-os-note">
              <strong>Studio OS:</strong> Shared infrastructure, coordination, standards, and governance support.
            </div>
            <div className="vp-note-disclaimer">
              Illustrative constraint examples showing dynamic assembly, not rigid pod templates.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
