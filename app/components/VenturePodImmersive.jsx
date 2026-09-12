'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const needs = [
  {
    id: 'product',
    num: '01',
    label: 'Product & Delivery',
    kicker: 'PRODUCT & DELIVERY',
    desc: 'When the priority is building, validating, or deploying core software and systems.',
    activeCaps: [
      { name: 'Product', role: 'Architecture, scoping, and roadmap' },
      { name: 'Engineering', role: 'Resilient backend systems and APIs' },
      { name: 'Design', role: 'Interface design and ergonomics' },
      { name: 'AI & Data', role: 'Data pipelines and workflow automation' }
    ],
    reserveCaps: ['Operations', 'Finance', 'Growth', 'Sales', 'Distribution', 'Research', 'Legal', 'Governance']
  },
  {
    id: 'market',
    num: '02',
    label: 'Market & Distribution',
    kicker: 'MARKET & DISTRIBUTION',
    desc: 'When the priority is getting the product into real customer workflows and securing distribution.',
    activeCaps: [
      { name: 'Growth', role: 'Acquisition loops and conversion analysis' },
      { name: 'Sales', role: 'Pilot agreements and commercial contracts' },
      { name: 'Distribution', role: 'Channel partnerships and integrations' },
      { name: 'Research', role: 'Customer interviews and user feedback' }
    ],
    reserveCaps: ['Product', 'Engineering', 'Design', 'AI & Data', 'Operations', 'Finance', 'Legal', 'Governance']
  },
  {
    id: 'operations',
    num: '03',
    label: 'Operations & Structure',
    kicker: 'OPERATIONS & STRUCTURE',
    desc: 'When the priority is unit economics, governance, regulatory positioning, and operational discipline.',
    activeCaps: [
      { name: 'Operations', role: 'Repeatable runbooks and team SLAs' },
      { name: 'Finance', role: 'Unit economics modeling and margin controls' },
      { name: 'Governance', role: 'Corporate structure and board rhythm' },
      { name: 'Legal', role: 'Regulatory compliance and contracts' }
    ],
    reserveCaps: ['Product', 'Engineering', 'Design', 'AI & Data', 'Growth', 'Sales', 'Distribution', 'Research']
  }
];

export default function VenturePodImmersive() {
  const [activeNeedIdx, setActiveNeedIdx] = useState(0);
  const currentNeed = needs[activeNeedIdx];

  return (
    <section className="vpi-section" id="venture-pods" aria-label="Venture Pod">
      <style>{`
        .vpi-section {
          background-color: #0C2017;
          color: #FFFFFF;
          padding: 120px 0 130px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          position: relative;
        }

        @media (max-width: 768px) {
          .vpi-section {
            padding: 64px 0 74px;
          }
        }

        .vpi-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        @media (max-width: 480px) {
          .vpi-shell {
            padding: 0 20px;
          }
        }

        /* 3-Column Editorial Grid */
        .vpi-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr 0.75fr;
          gap: 48px;
          align-items: start;
        }

        @media (max-width: 1040px) {
          .vpi-grid {
            grid-template-columns: 1fr 1.2fr;
            gap: 40px;
          }
          .vpi-nav-col {
            grid-column: 1 / -1;
            order: -1;
            margin-bottom: 8px;
          }
        }

        @media (max-width: 768px) {
          .vpi-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        /* Left Narrative */
        .vpi-narrative {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .vpi-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .vpi-headline {
          font: 700 clamp(32px, 3.6vw, 46px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0;
        }

        .vpi-support {
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.78);
          margin: 0;
        }

        .vpi-link {
          font: 600 13.5px/1.2 'Space Grotesk', sans-serif;
          color: #FFFFFF;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 10px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          width: fit-content;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .vpi-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        /* Middle Assembly Stage */
        .vpi-stage {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .vpi-stage-kicker {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .vpi-stage-desc {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.88);
          margin: 0;
        }

        .vpi-caps-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        @media (max-width: 580px) {
          .vpi-caps-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }

        .vpi-cap-card {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 3px;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }

        .vpi-cap-card:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: rgba(255, 255, 255, 0.22);
        }

        .vpi-cap-name {
          font: 700 15.5px/1.2 'Space Grotesk', sans-serif;
          color: #FFFFFF;
        }

        .vpi-cap-role {
          font-size: 13px;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .vpi-reserve-area {
          margin-top: 10px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .vpi-reserve-label {
          font: 600 10.5px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 10px;
        }

        .vpi-reserve-list {
          font: 500 12.5px/1.6 'Space Grotesk', sans-serif;
          color: rgba(255, 255, 255, 0.6);
        }

        /* Right Selector Navigation */
        .vpi-nav-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
          border-left: 1px solid rgba(255, 255, 255, 0.12);
          padding-left: 28px;
        }

        @media (max-width: 1040px) {
          .vpi-nav-col {
            flex-direction: row;
            border-left: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
            padding-left: 0;
            padding-bottom: 16px;
            overflow-x: auto;
            gap: 16px;
          }
        }

        .vpi-nav-item {
          background: transparent;
          border: none;
          padding: 14px 0;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          display: flex;
          flex-direction: column;
          gap: 4px;
          position: relative;
          transition: color 0.2s ease;
        }

        .vpi-nav-label {
          font: 700 16px/1.2 'Hanken Grotesk', sans-serif;
          color: rgba(255, 255, 255, 0.5);
          transition: color 0.2s ease;
        }

        .vpi-nav-item:hover .vpi-nav-label {
          color: rgba(255, 255, 255, 0.85);
        }

        .vpi-nav-item.is-active .vpi-nav-label {
          color: #FFFFFF;
        }

        .vpi-nav-line {
          width: 32px;
          height: 2px;
          background: var(--gold, #B8933F);
          margin-top: 4px;
        }

        @media (max-width: 1040px) {
          .vpi-nav-item {
            padding: 8px 12px;
            white-space: nowrap;
          }
        }
      `}</style>

      <div className="vpi-shell">
        <div className="vpi-grid">
          {/* Left Narrative */}
          <div className="vpi-narrative">
            <span className="vpi-eyebrow">Venture Pod</span>
            <h2 className="vpi-headline">The team changes with the work.</h2>
            <p className="vpi-support">
              We assemble the capabilities a venture needs to move forward. As priorities change from product to distribution to operations, the multidisciplinary team evolves.
            </p>
            <Link className="vpi-link" href="/how-it-works#venture-pods">
              See how the Pod works <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Middle Assembly Stage */}
          <div
            className="vpi-stage"
            role="tabpanel"
            id={`vpi-panel-${currentNeed.id}`}
            aria-labelledby={`vpi-tab-${currentNeed.id}`}
          >
            <span className="vpi-stage-kicker">{currentNeed.kicker}</span>
            <p className="vpi-stage-desc">{currentNeed.desc}</p>

            <div className="vpi-caps-grid">
              {currentNeed.activeCaps.map((cap) => (
                <div key={cap.name} className="vpi-cap-card">
                  <span className="vpi-cap-name">{cap.name}</span>
                  <p className="vpi-cap-role">{cap.role}</p>
                </div>
              ))}
            </div>

            <div className="vpi-reserve-area">
              <div className="vpi-reserve-label">Additional Capabilities (On Call)</div>
              <div className="vpi-reserve-list">
                {currentNeed.reserveCaps.join(' · ')}
              </div>
            </div>
          </div>

          {/* Right Selector Column */}
          <div className="vpi-nav-col" role="tablist" aria-label="Venture need selector">
            {needs.map((item, idx) => {
              const isActive = activeNeedIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`vpi-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls={`vpi-panel-${item.id}`}
                  className={`vpi-nav-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveNeedIdx(idx)}
                >
                  <span className="vpi-nav-label">{item.label}</span>
                  {isActive && <span className="vpi-nav-line" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

