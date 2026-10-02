'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STAGES = [
  {
    num: '01',
    name: 'Prospect',
    headline: 'Market Inefficiency & Thesis Formulation',
    focus: 'Uncovering unaddressed African market friction and stress-testing commercial defensibility before allocating substantial capital.',
    deliverables: [
      'Problem thesis and initial market sizing',
      'Value pool mapping and unit economics modeling',
      'Preliminary founder and venture lead alignment'
    ],
    photo: '/images/lagos-strategy-final.jpg',
    photoCaption: 'Thesis formulation and problem mapping in Lagos studio'
  },
  {
    num: '02',
    name: 'Explore',
    headline: 'Customer Proof & Rapid Prototyping',
    focus: 'Direct field interviews, customer commitment validation, and functional prototypes to verify true demand rather than theoretical interest.',
    deliverables: [
      'Customer discovery interviews and problem validation',
      'Interactive functional prototype testing',
      'Technical architecture and regulatory posture blueprint'
    ],
    photo: '/images/lagos-product.jpg',
    photoCaption: 'Interactive prototype validation with operational stakeholders'
  },
  {
    num: '03',
    name: 'Build',
    headline: 'Production Assembly & Sovereign Launch',
    focus: 'Deploying dedicated Adaptive Pods across engineering, design, and operations to build production-grade software and launch early revenue loops.',
    deliverables: [
      'Production-grade resilient software architecture',
      'Dedicated Adaptive Pod deployment and team integration',
      'First commercial customer contracts and live revenue loops'
    ],
    photo: '/images/build-ship-scale-lagos.jpg',
    photoCaption: 'Engineering pod deploying core production systems'
  },
  {
    num: '04',
    name: 'Scale',
    headline: 'Institutional Governance & Expansion',
    focus: 'Transitioning the company to independent management, securing growth capital alliances, and scaling operations across pan-African markets.',
    deliverables: [
      'Independent leadership governance and transition',
      'Capital syndication and institutional balance sheet support',
      'Cross-border expansion and operational telemetry scale'
    ],
    photo: '/images/lagos-team.jpg',
    photoCaption: 'Long-term governance and enterprise scaling review'
  }
];

export default function ActLifecycle() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const containerRef = useRef(null);
  const leftRailRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Pinning and stage transitions on desktop screens
    const isDesktop = window.innerWidth > 960;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: leftRailRef.current,
        pinSpacing: false,
      });

      // Track individual stage scroll milestones
      const stageSections = gsap.utils.toArray('.stage-scroll-checkpoint');
      stageSections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveStageIndex(index),
          onEnterBack: () => setActiveStageIndex(index),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="lifecycle-experience">
      <style>{`
        .lifecycle-experience {
          position: relative;
          background: #183A37;
          color: #F5F4F1;
          padding: 80px 0 120px;
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
        }

        .lifecycle-container {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Act Header */
        .lifecycle-intro {
          max-width: 820px;
          margin-bottom: 64px;
        }

        .lifecycle-eyebrow {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #B8933F;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .lifecycle-eyebrow::before {
          content: '';
          display: inline-block;
          width: 14px;
          height: 2px;
          background: #B8933F;
        }

        .lifecycle-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(34px, 4.4vw, 62px);
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: #F5F4F1;
          margin: 0 0 16px;
          font-weight: 700;
        }

        .lifecycle-desc {
          font-size: clamp(16px, 1.18vw, 19px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        /* Two-Column Storytelling Stage */
        .lifecycle-storytelling-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 60px;
          align-items: start;
        }

        /* Left Rail: Pinned Stage Nav & Review Gates */
        .lifecycle-left-rail {
          display: flex;
          flex-direction: column;
          gap: 36px;
        }

        .stage-nav-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-left: 2px solid rgba(184, 147, 63, 0.25);
          padding-left: 24px;
          position: relative;
        }

        /* Active Gold Thread Line inside the nav */
        .gold-thread-indicator {
          position: absolute;
          left: -2px;
          width: 2px;
          height: 25%;
          background: #B8933F;
          box-shadow: 0 0 10px #B8933F;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .stage-nav-item {
          display: flex;
          align-items: baseline;
          gap: 16px;
          background: none;
          border: none;
          padding: 8px 0;
          text-align: left;
          cursor: pointer;
          opacity: 0.45;
          transition: all 0.25s ease;
        }

        .stage-nav-item.is-active {
          opacity: 1;
        }

        .nav-num {
          font-family: var(--font-mono, monospace);
          font-size: 14px;
          color: #B8933F;
          font-weight: 600;
        }

        .nav-name {
          font-family: var(--font-display, inherit);
          font-size: clamp(32px, 3.2vw, 48px);
          font-weight: 800;
          color: #F5F4F1;
          letter-spacing: -0.04em;
          text-transform: uppercase;
        }

        /* Evidence Review Mechanism Docket */
        .evidence-review-docket {
          background: #0F2725;
          border: 1px solid rgba(184, 147, 63, 0.35);
          padding: 24px;
        }

        .review-docket-header {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #B8933F;
          margin-bottom: 12px;
          display: block;
        }

        .review-motto-callout {
          font-family: var(--font-display, inherit);
          font-size: 20px;
          font-weight: 700;
          color: #F5F4F1;
          margin-bottom: 14px;
        }

        .review-gates-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .gate-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: rgba(245, 244, 241, 0.85);
          line-height: 1.4;
        }

        .gate-tag {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          font-weight: 700;
          padding: 3px 8px;
          background: rgba(184, 147, 63, 0.2);
          border: 1px solid #B8933F;
          color: #F5F4F1;
        }

        /* Right Column: Stage Checkpoints & Content */
        .lifecycle-right-column {
          display: flex;
          flex-direction: column;
          gap: 64px;
        }

        .stage-scroll-checkpoint {
          display: flex;
          flex-direction: column;
          gap: 24px;
          background: rgba(15, 39, 37, 0.6);
          border: 1px solid rgba(184, 147, 63, 0.3);
          padding: 32px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
        }

        .checkpoint-tag {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #B8933F;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(245, 244, 241, 0.1);
          padding-bottom: 10px;
        }

        .checkpoint-headline {
          font-family: var(--font-display, inherit);
          font-size: clamp(24px, 2.2vw, 32px);
          font-weight: 700;
          color: #F5F4F1;
          margin: 0;
          line-height: 1.15;
        }

        .checkpoint-focus {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        /* Deliverable Checklist */
        .checkpoint-deliverables {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: rgba(0, 0, 0, 0.2);
          padding: 16px;
          border-left: 2px solid #B8933F;
        }

        .deliverable-title {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #B8933F;
        }

        .deliverable-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          color: #F5F4F1;
        }

        .deliverable-marker {
          width: 5px;
          height: 5px;
          background: #B8933F;
          border-radius: 50%;
        }

        /* Documentary Photo Plate */
        .checkpoint-photo-plate {
          position: relative;
          border: 1px solid rgba(184, 147, 63, 0.25);
          background: #000;
          overflow: hidden;
        }

        .checkpoint-photo-img {
          width: 100%;
          aspect-ratio: 16 / 9;
          object-fit: cover;
          display: block;
          filter: grayscale(12%) contrast(106%);
        }

        .checkpoint-photo-meta {
          display: flex;
          justify-content: space-between;
          padding: 8px 12px;
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          color: rgba(245, 244, 241, 0.65);
          background: #0F2725;
        }

        @media (max-width: 960px) {
          .lifecycle-storytelling-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .lifecycle-left-rail {
            position: relative !important;
            top: auto !important;
          }
          .stage-nav-stack {
            flex-direction: row;
            overflow-x: auto;
            border-left: none;
            border-bottom: 2px solid rgba(184, 147, 63, 0.25);
            padding-left: 0;
            padding-bottom: 12px;
          }
          .gold-thread-indicator {
            display: none;
          }
          .nav-name {
            font-size: 20px;
          }
        }
      `}</style>

      <div className="lifecycle-container">
        {/* Intro */}
        <div className="lifecycle-intro">
          <div className="lifecycle-eyebrow">Canonical Lifecycle</div>
          <h2 className="lifecycle-title">How a venture moves from thesis to scale.</h2>
          <p className="lifecycle-desc">
            We do not rush ideas into premature scaling. Every venture progresses through four
            disciplined stages governed by empirical evidence review gates.
          </p>
        </div>

        {/* Dual-Column Storytelling Stage */}
        <div className="lifecycle-storytelling-grid">
          {/* Left Rail */}
          <div ref={leftRailRef} className="lifecycle-left-rail">
            <div className="stage-nav-stack">
              <div
                className="gold-thread-indicator"
                style={{ transform: `translateY(${activeStageIndex * 100}%)` }}
                aria-hidden="true"
              />
              {STAGES.map((s, idx) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => {
                    setActiveStageIndex(idx);
                    const el = document.getElementById(`stage-checkpoint-${idx}`);
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`stage-nav-item ${idx === activeStageIndex ? 'is-active' : ''}`}
                >
                  <span className="nav-num">{s.num}</span>
                  <span className="nav-name">{s.name}</span>
                </button>
              ))}
            </div>

            {/* Evidence Review Mechanism */}
            <div className="evidence-review-docket">
              <span className="review-docket-header">Empirical Decision Mechanism</span>
              <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'rgba(245, 244, 241, 0.85)', margin: '8px 0 16px' }}>
                Every active venture gets an evidence review at least every 90 days. The review decides one of three things:
              </p>
              <div className="review-gates-list">
                <div className="gate-pill">
                  <span className="gate-tag">SHIP</span>
                  <span>Ship it to Scale when customer evidence confirms traction.</span>
                </div>
                <div className="gate-pill">
                  <span className="gate-tag">ITERATE</span>
                  <span>Iterate with a new target and bounded validation budget.</span>
                </div>
                <div className="gate-pill">
                  <span className="gate-tag">KILL</span>
                  <span>Stop active support for that thesis. Stopping applies to the thesis, not the founder.</span>
                </div>
              </div>
              <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#B8933F', marginTop: '16px', margin: '16px 0 0' }}>
                You lead throughout. We help build the company&apos;s capacity to stand on its own.
              </p>
            </div>
          </div>

          {/* Right Column Checkpoints */}
          <div className="lifecycle-right-column">
            {STAGES.map((stage, idx) => (
              <div
                key={stage.name}
                id={`stage-checkpoint-${idx}`}
                className="stage-scroll-checkpoint"
              >
                <div className="checkpoint-tag">
                  <span>Stage {stage.num}</span>
                  <span>{stage.name}</span>
                </div>

                <h3 className="checkpoint-headline">{stage.headline}</h3>

                <p className="checkpoint-focus">{stage.focus}</p>

                <div className="checkpoint-deliverables">
                  <span className="deliverable-title">Evidence Deliverables</span>
                  {stage.deliverables.map((d) => (
                    <div key={d} className="deliverable-item">
                      <span className="deliverable-marker" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="checkpoint-photo-plate">
                  <img
                    src={stage.photo}
                    alt={stage.photoCaption}
                    className="checkpoint-photo-img"
                  />
                  <div className="checkpoint-photo-meta">
                    <span>Field Documentation</span>
                    <span>{stage.photoCaption}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
