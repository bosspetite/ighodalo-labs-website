'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Ventures are described anonymously. Do not add a venture name, brand, domain,
// named integration partner or identifying city unless that venture has given
// explicit written approval to be named publicly.
const ventures = [
  {
    id: 'fintech-risk',
    tab: 'Risk technology',
    name: 'A risk-management technology company',
    category: 'Financial Technology',
    headline: 'Helping traders put their own risk rules into practice.',
    summary: 'The work focuses on translating trading rules into product requirements and technical systems for more consistent execution.',
    stage: 'Build',
    contribution: 'Product architecture, engineering and risk systems',
    href: '/apply/start?path=founder',
    linkLabel: 'Explore founder partnership',
    image: '/images/realwork-fintech-risk.jpg',
    imageAlt: 'High-performance financial workstation displaying risk intelligence and telemetry monitoring'
  },
  {
    id: 'services-operations',
    tab: 'Home services',
    name: 'An on-demand home-services company',
    category: 'Services & Operations',
    headline: 'Making everyday service delivery more reliable.',
    summary: 'The work brings service design and operating processes together, with a focus on coordinating supply, scheduling and consistent delivery.',
    stage: 'Build',
    contribution: 'Operating model, service design and quality workflows',
    href: '/apply/start?path=builder',
    linkLabel: 'Explore builder collaboration',
    image: '/images/realwork-services-operations.jpg',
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
          color: var(--gold-ink, #8A6A22);
          margin: 0 0 12px;
        }

        .rws-title {
          font: 700 clamp(36px, 4.4vw, 52px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        /* Minimal Single-Navigation Selector */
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
          gap: 16px;
        }

        .rws-cat {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold-ink, #8A6A22);
          margin: 0;
        }

        .rws-name {
          font: 700 clamp(32px, 3.6vw, 44px)/1.12 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .rws-tagline {
          font-size: 17px;
          line-height: 1.5;
          font-weight: 600;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .rws-summary {
          font-size: 15.5px;
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0 0 8px;
        }

        .rws-meta {
          display: grid;
            grid-template-columns: 0.6fr 1.8fr;
          gap: 18px 24px;
          margin: 4px 0 12px;
          padding: 18px 0;
          border-top: 1px solid var(--line, #E2E0DA);
          border-bottom: 1px solid var(--line, #E2E0DA);
        }

        @media (max-width: 560px) {
          .rws-meta {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }

        .rws-meta dt {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-ink, #8A6A22);
          margin: 0 0 6px;
        }

        .rws-meta dd {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.45;
          font-weight: 600;
          color: var(--forest, #183A37);
        }

        .rws-note {
          margin: 14px 0 0;
          font-size: 15px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
          max-width: 560px;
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
          color: var(--gold-ink, #8A6A22);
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
        <div className="rws-header" data-reveal>
          <p className="rws-eyebrow">In Practice</p>
          <h2 className="rws-title">Real work. Real ventures.</h2>
          <p className="rws-note">A view into the work, with ventures described anonymously.</p>
        </div>

        {/* Minimal Selector Tabs */}
        <div className="rws-selector" role="tablist" aria-label="Featured ventures">
          {ventures.map((v, i) => (
            <button
              key={v.id}
              role="tab"
              id={`rws-tab-${v.id}`}
              aria-selected={activeIdx === i}
              aria-controls="rws-panel"
              tabIndex={activeIdx === i ? 0 : -1}
              onKeyDown={(event) => {
                const next = event.key === 'ArrowRight' ? (i + 1) % ventures.length : event.key === 'ArrowLeft' ? (i + ventures.length - 1) % ventures.length : event.key === 'Home' ? 0 : event.key === 'End' ? ventures.length - 1 : null;
                if (next === null) return;
                event.preventDefault();
                setActiveIdx(next);
                document.getElementById(`rws-tab-${ventures[next].id}`)?.focus();
              }}
              className={`rws-tab ${activeIdx === i ? 'active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              {v.tab}
            </button>
          ))}
        </div>

        {/* 2-Column Case Breakdown */}
        <div 
          className="rws-stage"
          id="rws-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`rws-tab-${current.id}`}
        >
          <div className="rws-narrative">
            <span className="rws-cat">{current.category}</span>
            <h3 className="rws-name">{current.name}</h3>
            <p className="rws-tagline">{current.headline}</p>
            <p className="rws-summary">{current.summary}</p>

            <dl className="rws-meta">
              <div>
                <dt>Labs stage</dt>
                <dd>{current.stage}</dd>
              </div>
              <div>
                <dt>Studio contribution</dt>
                <dd>{current.contribution}</dd>
              </div>
            </dl>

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
              className="rws-img"
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
        </div>
        <p className="rws-note rws-photo-note">Photography illustrates the sectors. It does not depict the ventures or their teams.</p>
      </div>
    </section>
  );
}
