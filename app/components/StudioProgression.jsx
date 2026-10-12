'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

const progressionStages = [
  {
    num: '01',
    name: 'Prospect',
    tagline: 'Meet the company.',
    desc: 'We get to know founders, ideas, products and businesses that could join the Studio.',
    outcome: 'A shared picture.',
    activities: [
      'Founding team and opportunity discovery',
      'Thesis formulation and customer problem sizing',
      'Early fit and capability alignment'
    ]
  },
  {
    num: '02',
    name: 'Explore',
    tagline: 'Find the biggest uncertainty.',
    desc: 'A short diagnosis of the customer, the evidence so far and what the venture needs. It ends with a decision to build or to stop.',
    outcome: 'A decision to build.',
    activities: [
      'Customer and market validation diagnosis',
      'Bounded experiment design',
      'Build admission or stop decision'
    ]
  },
  {
    num: '03',
    name: 'Build',
    tagline: 'Turn the constraint into the work.',
    desc: 'Assemble the people, product and systems the venture needs, and run experiments that produce evidence.',
    outcome: 'Evidence.',
    activities: [
      'Adaptive Pod assembly and deployment',
      'Product systems and technical architecture',
      'Customer experiments and commercial evidence'
    ]
  },
  {
    num: '04',
    name: 'Scale',
    tagline: 'Grow what is working.',
    desc: 'The venture graduates and grows under its own team, through the route that fits.',
    outcome: 'A more independent company.',
    activities: [
      'Graduation to venture team operation',
      'Sustainable distribution and operational telemetry',
      'Capital syndication and strategic expansion'
    ]
  }
];

export default function StudioProgression() {
  const [activeStage, setActiveStage] = useState(0);
  const [direction, setDirection] = useState('forward');
  const [inView, setInView] = useState(false);
  const containerRef = useRef(null);
  const isUserInteracting = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desktop scroll-linked progression
  useEffect(() => {
    const handleScroll = () => {
      if (isUserInteracting.current) return;
      const el = containerRef.current;
      if (!el || window.innerWidth <= 860) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When section enters the active reading zone
      if (rect.top <= windowHeight * 0.4 && rect.bottom >= windowHeight * 0.2) {
        const totalDist = rect.height - windowHeight * 0.4;
        const currentDist = Math.max(0, -rect.top + windowHeight * 0.3);
        const progress = Math.min(1, Math.max(0, currentDist / totalDist));

        let targetIndex = 0;
        if (progress > 0.66) targetIndex = 2;
        else if (progress > 0.33) targetIndex = 1;

        if (targetIndex !== activeStage) {
          setDirection(targetIndex > activeStage ? 'forward' : 'backward');
          setActiveStage(targetIndex);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeStage]);

  const selectStage = useCallback((index) => {
    if (index === activeStage) return;
    isUserInteracting.current = true;
    setDirection(index > activeStage ? 'forward' : 'backward');
    setActiveStage(index);

    // Release scroll lock after interaction settles
    setTimeout(() => {
      isUserInteracting.current = false;
    }, 1200);
  }, [activeStage]);

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectStage(index);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectStage((index + 1) % progressionStages.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectStage((index - 1 + progressionStages.length) % progressionStages.length);
    }
  };

  const current = progressionStages[activeStage];

  return (
    <section
      ref={containerRef}
      className={`sp-section ${inView ? 'sp-in-view' : ''}`}
      id="studio-progression"
      aria-label="Studio Progression: Build, Ship, Scale"
    >
      <style>{`
        .sp-section {
          background-color: #EDEBE6;
          padding: 100px 0 110px;
          border-top: 1px solid rgba(24, 58, 55, 0.08);
          position: relative;
        }

        .sp-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* Header */
        .sp-header {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
          align-items: end;
          margin-bottom: 56px;
          padding-bottom: 28px;
          border-bottom: 1px solid rgba(24, 58, 55, 0.28);
        }

        .sp-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          margin: 0 0 14px;
        }

        .sp-title {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: clamp(38px, 4.4vw, 56px);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .sp-lead {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 18px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
          margin: 0;
          max-width: 460px;
        }

        /* ================= DESKTOP HORIZONTAL PROGRESSION ( > 860px ) ================= */
        .sp-desktop {
          display: block;
        }

        /* 3-Stage Process Rail */
        .sp-rail-wrap {
          position: relative;
          margin-bottom: 44px;
          padding-top: 12px;
        }

        .sp-rail-track {
          position: absolute;
          top: 32px;
          left: 10%;
          right: 10%;
          height: 2px;
          background: rgba(24, 58, 55, 0.16);
          z-index: 1;
        }

        .sp-rail-fill {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          background: var(--forest, #183A37);
          transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .sp-stages-nav {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          position: relative;
          z-index: 2;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sp-stage-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: transparent;
          border: 0;
          cursor: pointer;
          padding: 0;
          text-align: center;
          transition: transform 0.2s ease;
        }

        .sp-stage-btn:focus-visible {
          outline: 2px solid var(--gold, #B8933F);
          outline-offset: 4px;
        }

        .sp-node-marker {
          width: 42px;
          height: 42px;
          background: #FFFFFF;
          border: 2px solid #7B8E8B;
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          font: 500 13px 'Space Grotesk', monospace;
          color: var(--graphite, #3B3F46);
          margin-bottom: 12px;
          transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
          box-shadow: 0 1px 2px rgba(28, 28, 28, 0.04);
        }

        .sp-stage-btn.active .sp-node-marker {
          background: var(--forest, #183A37);
          border-color: var(--forest, #183A37);
          color: #F5F4F1;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(24, 58, 55, 0.15);
        }

        .sp-stage-btn.passed .sp-node-marker {
          background: #FFFFFF;
          border-color: var(--forest, #183A37);
          color: var(--forest, #183A37);
        }

        .sp-node-title {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: rgba(24, 58, 55, 0.62);
          letter-spacing: -0.01em;
          transition: color 0.22s ease;
          margin-bottom: 4px;
        }

        .sp-stage-btn.active .sp-node-title {
          color: var(--forest, #183A37);
          font-weight: 800;
        }

        .sp-stage-btn.passed .sp-node-title {
          color: var(--ink, #1C1C1C);
        }

        .sp-node-tagline {
          font: 500 11px/1.2 'Space Grotesk', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(24, 58, 55, 0.75);
          transition: color 0.22s ease;
        }

        .sp-stage-btn.active .sp-node-tagline {
          color: var(--gold-text, #7A5F1E);
        }

        /* Stage Display Panel */
        .sp-display-panel {
          background: #FFFFFF;
          border: 1px solid rgba(24, 58, 55, 0.14);
          border-radius: 2px;
          padding: 44px 48px 48px;
          box-shadow: 0 1px 3px rgba(28, 28, 28, 0.05), 0 4px 16px rgba(28, 28, 28, 0.04);
          position: relative;
          overflow: hidden;
          min-height: 280px;
        }

        .sp-slide-content {
          position: relative;
          width: 100%;
        }

        .sp-slide-forward {
          animation: spSlideForward 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .sp-slide-backward {
          animation: spSlideBackward 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes spSlideForward {
          from {
            opacity: 0;
            transform: translateX(18px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes spSlideBackward {
          from {
            opacity: 0;
            transform: translateX(-18px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .sp-panel-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 56px;
          align-items: start;
        }

        .sp-panel-left {
          border-right: 1px solid #EAE8E2;
          padding-right: 48px;
        }

        .sp-stage-badge-row {
          display: flex;
          align-items: baseline;
          gap: 12px;
          margin-bottom: 12px;
        }

        .sp-stage-num-lg {
          font: 500 14px 'Space Grotesk', monospace;
          color: var(--gold-text, #7A5F1E);
          letter-spacing: 0.08em;
        }

        .sp-stage-title-lg {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 38px;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .sp-stage-desc {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 16.5px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0 0 28px;
        }

        .sp-stage-nav-hint {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sp-nav-arrow-btn {
          width: 36px;
          height: 36px;
          border: 1px solid #7B8E8B;
          border-radius: 2px;
          background: #F5F4F1;
          color: var(--forest, #183A37);
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.18s ease, border-color 0.18s ease;
        }

        .sp-nav-arrow-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .sp-nav-arrow-btn:not(:disabled):hover {
          background: var(--forest, #183A37);
          color: #F5F4F1;
          border-color: var(--forest, #183A37);
        }

        /* Activity List */
        .sp-panel-right h4 {
          font: 500 11px/1.2 'Space Grotesk', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--forest, #183A37);
          margin: 0 0 16px;
        }

        .sp-activity-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
        }

        .sp-activity-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 13px 0;
          border-bottom: 1px solid #EAE8E2;
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 15.5px;
          font-weight: 500;
          color: var(--ink, #1C1C1C);
        }

        .sp-activity-item:first-child {
          border-top: 1px solid #EAE8E2;
        }

        .sp-activity-tick {
          width: 5px;
          height: 5px;
          background: var(--gold, #B8933F);
          border-radius: 1px;
          flex-shrink: 0;
        }

        /* Section CTA */
        .sp-action-row {
          margin-top: 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 28px;
          border-top: 1px solid rgba(24, 58, 55, 0.16);
        }

        .sp-action-note {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 15px;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* ================= MOBILE VIEW ( <= 860px ) ================= */
        .sp-mobile {
          display: none;
        }

        @media (max-width: 860px) {
          .sp-section {
            padding: 64px 0 76px;
          }

          .sp-header {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-bottom: 36px;
            padding-bottom: 22px;
          }

          .sp-lead {
            font-size: 16px;
            max-width: none;
          }

          .sp-desktop {
            display: none;
          }

          .sp-mobile {
            display: block;
          }

          /* Mobile Vertical Timeline Spine */
          .sp-mobile-timeline {
            position: relative;
            padding-left: 28px;
          }

          .sp-mobile-spine {
            position: absolute;
            left: 11px;
            top: 16px;
            bottom: 40px;
            width: 2px;
            background: rgba(24, 58, 55, 0.16);
          }

          .sp-mobile-stage-card {
            position: relative;
            margin-bottom: 36px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 2px;
            padding: 24px 20px 22px;
            box-shadow: 0 1px 2px rgba(28, 28, 28, 0.04);
          }

          .sp-mobile-stage-card:last-child {
            margin-bottom: 0;
          }

          .sp-mobile-node-dot {
            position: absolute;
            left: -28px;
            top: 24px;
            width: 20px;
            height: 20px;
            background: #FFFFFF;
            border: 2px solid var(--forest, #183A37);
            border-radius: 2px;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            justify-content: center;
            font: 700 9px 'Space Grotesk', monospace;
            color: var(--forest, #183A37);
          }

          .sp-mobile-stage-header {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            margin-bottom: 8px;
            padding-bottom: 8px;
            border-bottom: 1px solid #EAE8E2;
          }

          .sp-mobile-stage-num {
            font: 500 12px 'Space Grotesk', monospace;
            color: var(--gold-text, #7A5F1E);
          }

          .sp-mobile-tagline {
            font: 500 10px 'Space Grotesk', sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: rgba(24, 58, 55, 0.62);
          }

          .sp-mobile-stage-title {
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 26px;
            font-weight: 700;
            line-height: 1.1;
            letter-spacing: -0.02em;
            color: var(--forest, #183A37);
            margin: 0 0 10px;
          }

          .sp-mobile-stage-desc {
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 14.5px;
            line-height: 1.55;
            color: var(--graphite, #3B3F46);
            margin: 0 0 18px;
          }

          .sp-mobile-act-label {
            font: 500 11px/1.2 'Space Grotesk', sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--forest, #183A37);
            margin: 0 0 10px;
            display: block;
          }

          .sp-mobile-act-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
          }

          .sp-mobile-act-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 9px 0;
            border-bottom: 1px solid #F0EEE8;
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 14px;
            color: var(--ink, #1C1C1C);
          }

          .sp-mobile-act-item:first-child {
            border-top: 1px solid #F0EEE8;
          }

          .sp-mobile-act-dot {
            width: 4px;
            height: 4px;
            background: var(--gold, #B8933F);
            border-radius: 1px;
            flex-shrink: 0;
          }

          .sp-action-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            margin-top: 36px;
            padding-top: 24px;
          }

          .sp-action-row .button {
            width: 100%;
          }
        }

        /* ================= PREFERS-REDUCED-MOTION ================= */
        @media (prefers-reduced-motion: reduce) {
          .sp-slide-forward,
          .sp-slide-backward,
          .sp-rail-fill,
          .sp-node-marker {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="sp-shell">
        {/* Intro Header */}
        <div className="sp-header">
          <div>
            <p className="sp-eyebrow">HOW WE BUILD · 02 / FORWARD</p>
            <h2 className="sp-title">Prospect. Explore. Build. Scale.</h2>
          </div>
          <p className="sp-lead">
            The starting point can change. The direction is forward.
          </p>
        </div>

        {/* ================= DESKTOP HORIZONTAL PROCESS ================= */}
        <div className="sp-desktop">
          <div className="sp-rail-wrap">
            <div className="sp-rail-track">
              <div
                className="sp-rail-fill"
                style={{ width: `${(activeStage / (progressionStages.length - 1)) * 100}%` }}
              />
            </div>

            <ol className="sp-stages-nav" role="tablist" aria-label="Studio Progression Stages">
              {progressionStages.map((st, idx) => {
                const isActive = activeStage === idx;
                const isPassed = activeStage > idx;
                return (
                  <li key={st.num} role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`sp-panel-${st.num}`}
                      id={`sp-tab-${st.num}`}
                      className={`sp-stage-btn ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                      onClick={() => selectStage(idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                    >
                      <span className="sp-node-marker" aria-hidden="true">
                        {st.num}
                      </span>
                      <span className="sp-node-title">{st.name}</span>
                      <span className="sp-node-tagline">{st.tagline}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Active Stage Display Panel */}
          <div
            className="sp-display-panel"
            id={`sp-panel-${current.num}`}
            role="tabpanel"
            aria-labelledby={`sp-tab-${current.num}`}
          >
            <div
              key={current.num}
              className={`sp-slide-content ${direction === 'forward' ? 'sp-slide-forward' : 'sp-slide-backward'}`}
            >
              <div className="sp-panel-grid">
                <div className="sp-panel-left">
                  <div className="sp-stage-badge-row">
                    <span className="sp-stage-num-lg">{current.num}</span>
                    <h3 className="sp-stage-title-lg">{current.name}</h3>
                  </div>
                  <p className="sp-stage-desc">{current.desc}</p>

                  <div className="sp-stage-nav-hint">
                    <button
                      type="button"
                      className="sp-nav-arrow-btn"
                      onClick={() => selectStage(activeStage - 1)}
                      disabled={activeStage === 0}
                      aria-label="Previous stage"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="sp-nav-arrow-btn"
                      onClick={() => selectStage(activeStage + 1)}
                      disabled={activeStage === progressionStages.length - 1}
                      aria-label="Next stage"
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="sp-panel-right">
                  <h4>Core Operational Activities</h4>
                  <ul className="sp-activity-list" aria-label={`${current.name} activities`}>
                    {current.activities.map((act) => (
                      <li key={act} className="sp-activity-item">
                        <span className="sp-activity-tick" aria-hidden="true" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOBILE VERTICAL TIMELINE ================= */}
        <div className="sp-mobile">
          <div className="sp-mobile-timeline">
            <div className="sp-mobile-spine" aria-hidden="true" />

            {progressionStages.map((st) => (
              <article key={st.num} className="sp-mobile-stage-card">
                <div className="sp-mobile-node-dot" aria-hidden="true">
                  {st.num}
                </div>

                <div className="sp-mobile-stage-header">
                  <span className="sp-mobile-stage-num">{st.num}</span>
                  <span className="sp-mobile-tagline">{st.tagline}</span>
                </div>

                <h3 className="sp-mobile-stage-title">{st.name}</h3>
                <p className="sp-mobile-stage-desc">{st.desc}</p>

                <strong className="sp-mobile-act-label">Core Activities</strong>
                <ul className="sp-mobile-act-list">
                  {st.activities.map((act) => (
                    <li key={act} className="sp-mobile-act-item">
                      <span className="sp-mobile-act-dot" aria-hidden="true" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Review Strip */}
        <div style={{ marginTop: '48px', padding: '24px 28px', background: '#FFFFFF', border: '1px solid rgba(24, 58, 55, 0.14)', borderLeft: '4px solid #B8933F', borderRadius: '3px' }}>
          <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7A5F1E', margin: '0 0 10px' }}>
            Evidence Review Strip
          </h4>
          <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#3B3F46', margin: 0 }}>
            Every active venture gets an evidence review at least every 90 days. The review decides one of three things: ship it to Scale, iterate with a new target, or stop active support for that thesis. Stopping applies to the thesis, not the founder.
          </p>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#183A37', margin: '14px 0 0' }}>
            You lead throughout. We help build the company&apos;s capacity to stand on its own.
          </p>
        </div>

        {/* Section Action Row */}
        <div className="sp-action-row">
          <p className="sp-action-note">
            Each company moves through the model at the pace its evidence demands.
          </p>
          <Link className="button" href="/apply">
            {INTAKE_MODE_COPY[getIntakeMode()]?.headerButton === 'Apply' ? 'Apply to build with us' : 'Register interest'}
          </Link>
        </div>
      </div>
    </section>
  );
}
