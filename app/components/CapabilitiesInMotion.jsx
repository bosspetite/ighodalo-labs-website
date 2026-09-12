'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const capabilityChapters = [
  {
    num: '01',
    tab: 'Product',
    kicker: 'Build the Product',
    headline: 'Technical systems and user experience.',
    summary: 'Architecting core software, intuitive interfaces, and automated data workflows designed to solve real operational bottlenecks from day zero.',
    disciplines: ['Product Architecture', 'Full-Stack Systems', 'UI/UX Design', 'Data & AI Workflows'],
    focus: [
      'Resilient backend infrastructure and validated APIs',
      'High ergonomics interface systems designed for heavy usage',
      'Clean data pipelines for operational telemetry',
      'Rapid release cadence with automated continuous testing'
    ],
    image: '/images/next-company-tech-team.jpg',
    imageAlt: 'Software engineers and technical operators collaborating on core product architecture',
    tag: 'Technical Systems'
  },
  {
    num: '02',
    tab: 'Company',
    kicker: 'Build the Company',
    headline: 'Foundations, finance, and governance.',
    summary: 'Establishing legal resilience, transparent unit economics, accounting controls, and operating foundations before commercial scaling compounds risk.',
    disciplines: ['Operating Workflows', 'Unit Economics', 'Corporate Governance', 'Regulatory Positioning'],
    focus: [
      'Clean corporate formation, cap table, and founder vesting',
      'Unit margin accountability and working capital controls',
      'Regulatory positioning and jurisdictional compliance',
      'Operating rhythm and repeatable execution runbooks'
    ],
    image: '/images/project-table.jpg',
    imageAlt: 'Multidisciplinary team reviewing governance frameworks and operating systems',
    tag: 'Operating Foundations'
  },
  {
    num: '03',
    tab: 'Market',
    kicker: 'Build the Market',
    headline: 'Customer discovery and distribution.',
    summary: 'Discovering repeatable acquisition channels, securing initial reference customers, and testing commercial demand against real willingness to pay.',
    disciplines: ['Customer Discovery', 'Distribution Channels', 'Growth Operations', 'Commercial Strategy'],
    focus: [
      'Direct customer discovery and workflow shadow sessions',
      'Low friction pilot agreements and trial conversion paths',
      'Systematic distribution channel testing and unit CAC measurement',
      'Early commercial partnerships with industry stakeholders'
    ],
    image: '/images/lagos-product.jpg',
    imageAlt: 'Commercial strategy and customer discovery operators collaborating in Lagos',
    tag: 'Commercial Engine'
  },
  {
    num: '04',
    tab: 'Evidence',
    kicker: 'Build the Evidence',
    headline: 'Experiments, measurement, and learning.',
    summary: 'Testing hypotheses against live operating conditions, measuring true retention, and turning concrete feedback into enduring company value.',
    disciplines: ['Controlled Experiments', 'Telemetry Analysis', 'Feedback Triage', 'Operating Reviews'],
    focus: [
      'Explicit hypothesis testing prior to capital deployment',
      'Real time telemetry tracking customer retention',
      'Rapid feedback triage separating signal from noise',
      'Continuous studio learning system informing next decisions'
    ],
    image: '/images/design-studio.jpg',
    imageAlt: 'Founders analyzing live experiment metrics and user evidence in design studio',
    tag: 'Empirical Feedback'
  }
];

export default function CapabilitiesInMotion() {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const activeChapter = capabilityChapters[activeChapterIdx];

  // Auto progression pause on user interaction
  const nextChapter = () => {
    setActiveChapterIdx((prev) => (prev + 1) % capabilityChapters.length);
  };

  const prevChapter = () => {
    setActiveChapterIdx((prev) => (prev - 1 + capabilityChapters.length) % capabilityChapters.length);
  };

  return (
    <section
      className="cim-section"
      id="capabilities-in-motion"
      aria-label="Capabilities in motion: Connected studio disciplines"
    >
      <style>{`
        .cim-section {
          background-color: #FFFFFF;
          color: var(--black, #1C1C1C);
          padding: 120px 0 130px;
          border-top: 1px solid var(--line, #E2E0DA);
          position: relative;
        }

        @media (max-width: 768px) {
          .cim-section {
            padding: 64px 0 74px;
          }
        }

        .cim-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        @media (max-width: 480px) {
          .cim-shell {
            padding: 0 20px;
          }
        }

        /* Top Section Framing */
        .cim-header {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 48px;
          align-items: flex-end;
          margin-bottom: 56px;
          padding-bottom: 28px;
          border-bottom: 1px solid var(--line, #E2E0DA);
        }

        @media (max-width: 900px) {
          .cim-header {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 36px;
          }
        }

        .cim-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .cim-title {
          font: 700 clamp(36px, 4.2vw, 52px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .cim-lead {
          font-size: clamp(16px, 1.8vw, 18px);
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Chapter Navigation Rail */
        .cim-nav-rail {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 40px;
        }

        @media (max-width: 768px) {
          .cim-nav-rail {
            display: flex;
            overflow-x: auto;
            padding-bottom: 12px;
            gap: 10px;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .cim-nav-rail::-webkit-scrollbar {
            display: none;
          }
        }

        .cim-tab-btn {
          background: transparent;
          border: none;
          border-top: 2px solid var(--line, #E2E0DA);
          padding: 16px 0 12px;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          transition: border-color 0.25s ease;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 140px;
          min-height: 44px;
        }

        .cim-tab-btn:hover {
          border-color: var(--forest, #183A37);
        }

        .cim-tab-btn.is-active {
          border-color: var(--gold, #B8933F);
        }

        .cim-tab-idx {
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          color: var(--gold, #B8933F);
          text-transform: uppercase;
        }

        .cim-tab-label {
          font: 700 16px/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          transition: color 0.2s ease;
        }

        .cim-tab-btn:not(.is-active) .cim-tab-label {
          color: #7A7D84;
        }

        /* Connected Story Stage */
        .cim-stage {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 56px;
          align-items: center;
          background: #FAF9F6;
          border-radius: 4px;
          padding: 48px 44px;
          box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
        }

        @media (max-width: 960px) {
          .cim-stage {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 28px 18px;
          }
        }

        /* Media Frame */
        .cim-media-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          max-height: 440px;
          border-radius: 3px;
          overflow: hidden;
          background: #183A37;
          box-shadow: 0 12px 36px rgba(24, 58, 55, 0.12);
        }

        @media (max-width: 768px) {
          .cim-media-container {
            aspect-ratio: 16 / 10;
            height: auto;
            max-height: 280px;
          }
        }

        .cim-image-layer {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(1.02);
          transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        .cim-image-layer.is-active {
          opacity: 1;
          transform: scale(1);
          pointer-events: auto;
        }

        .cim-image-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        .cim-media-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(24, 58, 55, 0.9);
          bottom: 16px;
          left: 16px;
          background: rgba(24, 58, 55, 0.92);
          backdrop-filter: blur(8px);
          color: #FFFFFF;
          padding: 8px 14px;
          padding: 6px 12px;
          border-radius: 2px;
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          z-index: 2;
        }

        .cim-badge-dot {
          width: 6px;
          height: 6px;
          background: var(--gold, #B8933F);
          border-radius: 50%;
        }

        /* Narrative Column */
        .cim-narrative {
          display: flex;
          flex-direction: column;
          gap: 24px;
          gap: 20px;
        }

        .cim-chapter-kicker {
          font: 600 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .cim-chapter-headline {
          font: 700 clamp(28px, 3.2vw, 38px)/1.15 'Hanken Grotesk', sans-serif;
          font: 700 clamp(26px, 3vw, 36px)/1.15 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .cim-chapter-summary {
          font-size: 15.5px;
          font-size: 15px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Disciplines Pills */
        .cim-disciplines-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .cim-disc-pill {
          font: 600 11.5px/1 'Space Grotesk', sans-serif;
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          padding: 6px 12px;
          background: #FFFFFF;
          color: var(--forest, #183A37);
          border: 1px solid var(--line, #E2E0DA);
          border-radius: 2px;
        }

        /* Focus Bullet Points */
        .cim-focus-items {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          gap: 8px;
          border-top: 1px solid var(--line, #E2E0DA);
          padding-top: 20px;
          padding-top: 16px;
        }

        .cim-focus-item {
          display: flex;
          align-items: baseline;
          gap: 10px;
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--graphite, #3B3F46);
        }

        .cim-focus-dot {
          color: var(--gold, #B8933F);
          font-weight: 700;
          font-size: 14px;
        }

        /* Bottom Controls */
        .cim-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          padding-top: 12px;
        }

        .cim-step-count {
          font: 600 12px/1 'Space Grotesk', sans-serif;
          font: 600 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          color: #7A7D84;
        }

        .cim-nav-arrows {
          display: flex;
          gap: 8px;
        }

        .cim-arrow-btn {
          width: 36px;
          height: 36px;
          border-radius: 2px;
          border: 1px solid var(--line, #E2E0DA);
          background: #FFFFFF;
          color: var(--forest, #183A37);
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .cim-arrow-btn:hover {
          background: var(--forest, #183A37);
          color: #FFFFFF;
          border-color: var(--forest, #183A37);
        }
      `}</style>

      <div className="cim-shell">
        {/* Section Header */}
        <div className="cim-header">
          <div>
            <p className="cim-eyebrow">Capabilities in Motion</p>
            <h2 className="cim-title">Assembling what the work requires.</h2>
          </div>
          <div>
            <p className="cim-lead">
              Building an enduring company requires cross-functional execution across product, operations, market, and empirical evidence in tight, cohesive cycles.
            </p>
          </div>
        </div>

        {/* Unified Chapter Navigation Rail */}
        <div className="cim-nav-rail" role="tablist" aria-label="Capability chapters">
          {capabilityChapters.map((chap, idx) => {
            const isActive = idx === activeChapterIdx;
            return (
              <button
                key={chap.num}
                role="tab"
                aria-selected={isActive}
                tabIndex={0}
                className={`cim-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveChapterIdx(idx)}
              >
                <span className="cim-tab-idx">{chap.num} Chapter</span>
                <span className="cim-tab-label">{chap.kicker}</span>
              </button>
            );
          })}
        </div>

        {/* Connected Visual Stage */}
        <div className="cim-stage">
          {/* Media Stage: Pre-rendered eager loaded images with smooth crossfade */}
          <div className="cim-media-container">
            {capabilityChapters.map((chap, idx) => {
              const isActive = idx === activeChapterIdx;
              return (
                <div
                  key={chap.num}
                  className={`cim-image-layer ${isActive ? 'is-active' : ''}`}
                >
                  <Image
                    src={chap.image}
                    alt={chap.imageAlt}
                    fill
                    priority
                    loading="eager"
                    unoptimized
                    sizes="(max-width: 960px) 100vw, 55vw"
                    className="cim-image-img"
                  />
                </div>
              );
            })}

            {/* Media Badge */}
            <div className="cim-media-badge">
              <span className="cim-badge-dot" />
              <span>{activeChapter.tag}</span>
            </div>
          </div>

          {/* Narrative Stage */}
          <div className="cim-narrative">
            <div>
              <p className="cim-chapter-kicker">{activeChapter.kicker}</p>
              <h3 className="cim-chapter-headline">{activeChapter.headline}</h3>
            </div>

            <p className="cim-chapter-summary">{activeChapter.summary}</p>

            {/* Core Disciplines */}
            <div className="cim-disciplines-list">
              {activeChapter.disciplines.map((disc) => (
                <span key={disc} className="cim-disc-pill">{disc}</span>
              ))}
            </div>

            {/* Focus Items */}
            <ul className="cim-focus-items">
              {activeChapter.focus.map((item, i) => (
                <li key={i} className="cim-focus-item">
                  <span className="cim-focus-dot">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Controls */}
            <div className="cim-controls">
              <span className="cim-step-count">Chapter {activeChapter.num} of 04</span>
              <div className="cim-nav-arrows">
                <button
                  className="cim-arrow-btn"
                  onClick={prevChapter}
                  aria-label="Previous capability chapter"
                >
                  ←
                </button>
                <button
                  className="cim-arrow-btn"
                  onClick={nextChapter}
                  aria-label="Next capability chapter"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

