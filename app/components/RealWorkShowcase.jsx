'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ventures = [
  {
    id: 'propguard',
    name: 'MyPropGuard',
    category: 'Risk Intelligence and Infrastructure',
    tagline: 'Automated discipline and systematic drawdown protection for proprietary operators.',
    context: 'Proprietary traders and capitalized operators face critical drawdown vulnerability and unforced discipline failures in volatile market environments.',
    studioRole: 'Architected automated risk rule enforcement, quantitative telemetry, and real-time execution monitoring.',
    outcome: 'Active operational testing with systematic capital protection runbooks and real-time guardrails.',
    href: '/apply/start?path=founder',
    linkLabel: 'Explore founder partnership',
    image: '/images/realwork-propguard.jpg',
    imageAlt: 'High-performance financial workstation displaying risk intelligence and telemetry monitoring'
  },
  {
    id: 'cleanse',
    name: 'Cleanse.ng',
    category: 'Services and Operations',
    tagline: 'Tech-enabled commercial hygiene and facilities operations across urban centres.',
    context: 'Residential and commercial facilities operations across Nigeria suffer from fragmented supply, inconsistent standards, and unreliable scheduling.',
    studioRole: 'Engineered service delivery workflows, trained operator runbooks, automated dispatch mechanics, and quality verification.',
    outcome: 'Operational deployments across Lagos with standardized field operations and recurring commercial contracts.',
    href: '/apply/start?path=founder',
    linkLabel: 'Explore builder collaboration',
    image: '/images/realwork-cleanse.jpg',
    imageAlt: 'Professional facilities operator performing standardized commercial sanitation and hygiene workflows'
  }
];

export default function RealWorkShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ventures[activeIdx];

  return (
    <section className="rws-section" id="real-work" aria-label="Real work in practice">
      <style>{`
        .rws-section {
          background-color: #FFFFFF;
          padding: 120px 0 130px;
          border-top: 1px solid var(--line, #E2E0DA);
          position: relative;
        }

        @media (max-width: 768px) {
          .rws-section {
            padding: 64px 0 74px;
          }
        }

        .rws-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        @media (max-width: 480px) {
          .rws-shell {
            padding: 0 20px;
          }
        }

        /* Header */
        .rws-header {
          margin-bottom: 36px;
        }

        .rws-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .rws-title {
          font: 700 clamp(36px, 4.4vw, 52px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        /* Minimal Single-Navigation Selector (No 01/02 counters, no arrows) */
        .rws-selector {
          display: flex;
          align-items: center;
          gap: 32px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          margin-bottom: 48px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        @media (max-width: 768px) {
          .rws-selector {
            gap: 24px;
            margin-bottom: 32px;
          }
        }

        .rws-selector::-webkit-scrollbar {
          display: none;
        }

        .rws-tab {
          background: none;
          border: none;
          cursor: pointer;
          padding: 14px 0 16px;
          font: 600 17px/1.2 'Space Grotesk', sans-serif;
          color: var(--graphite, #3B3F46);
          position: relative;
          transition: color 0.2s ease;
          white-space: nowrap;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
        }

        .rws-tab:hover {
          color: var(--forest, #183A37);
        }

        .rws-tab.active {
          color: var(--forest, #183A37);
          font-weight: 700;
        }

        .rws-tab.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2.5px;
          background: var(--gold, #B8933F);
        }

        /* 2-Column Editorial Grid: Left Case Breakdown, Right Media */
        .rws-stage {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 60px;
          align-items: start;
        }

        @media (max-width: 900px) {
          .rws-stage {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        .rws-narrative {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .rws-cat {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .rws-name {
          font: 700 clamp(32px, 3.6vw, 44px)/1.12 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .rws-tagline {
          font-size: 16.5px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* High Alpha Style Structured Case Breakdown */
        .rws-meta-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 20px 0;
          border-top: 1px solid var(--line, #E2E0DA);
          border-bottom: 1px solid var(--line, #E2E0DA);
          margin: 4px 0 8px;
        }

        .rws-meta-item {
          display: grid;
          grid-template-columns: 100px 1fr;
          gap: 16px;
          align-items: baseline;
        }

        @media (max-width: 480px) {
          .rws-meta-item {
            grid-template-columns: 1fr;
            gap: 4px;
          }
        }

        .rws-meta-label {
          font: 600 11px/1.3 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .rws-meta-text {
          font-size: 14px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .rws-link {
          font: 600 14px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          width: fit-content;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .rws-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        /* Media Frame */
        .rws-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          max-height: 480px;
          background: #183A37;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 900px) {
          .rws-media {
            aspect-ratio: 16 / 10;
            height: auto;
            max-height: 280px;
          }
        }

        .rws-img {
          object-fit: cover;
          object-position: center;
          width: 100%;
          height: 100%;
          transition: transform 0.5s ease;
        }

        .rws-media:hover .rws-img {
          transform: scale(1.02);
        }
      `}</style>

      <div className="rws-shell">
        <div className="rws-header">
          <p className="rws-eyebrow">In Practice</p>
          <h2 className="rws-title">Real work. Real ventures.</h2>
        </div>

        {/* Minimal Selector Tabs */}
        <div className="rws-selector" role="tablist" aria-label="Featured ventures">
          {ventures.map((v, i) => (
            <button
              key={v.id}
              role="tab"
              id={`rws-tab-${v.id}`}
              aria-selected={activeIdx === i}
              aria-controls={`rws-panel-${v.id}`}
              className={`rws-tab ${activeIdx === i ? 'active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              {v.name}
            </button>
          ))}
        </div>

        {/* 2-Column Case Breakdown */}
        <div 
          className="rws-stage"
          id={`rws-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`rws-tab-${current.id}`}
        >
          <div className="rws-narrative">
            <span className="rws-cat">{current.category}</span>
            <h3 className="rws-name">{current.name}</h3>
            <p className="rws-tagline">{current.tagline}</p>

            <div className="rws-meta-grid">
              <div className="rws-meta-item">
                <span className="rws-meta-label">Context</span>
                <p className="rws-meta-text">{current.context}</p>
              </div>
              <div className="rws-meta-item">
                <span className="rws-meta-label">Studio Role</span>
                <p className="rws-meta-text">{current.studioRole}</p>
              </div>
              <div className="rws-meta-item">
                <span className="rws-meta-label">Outcome</span>
                <p className="rws-meta-text">{current.outcome}</p>
              </div>
            </div>

            <Link className="rws-link" href={current.href}>
              {current.linkLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="rws-media">
            <Image
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              fill
              priority
              unoptimized
              className="rws-img"
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

