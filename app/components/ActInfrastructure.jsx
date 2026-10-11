'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CAPABILITIES = [
  {
    id: 'strategy',
    label: 'Strategy',
    code: 'CAP-01',
    description: 'Market structuring, defensibility architecture, unit economics modeling, and competitive moat definition tailored for African markets.',
    deliverable: 'Commercial Thesis & Defensibility Model'
  },
  {
    id: 'product',
    label: 'Product',
    code: 'CAP-02',
    description: 'Rigorous customer discovery, technical scoping, high-fidelity prototypes, and rapid roadmap prioritization grounded in real user behaviors.',
    deliverable: 'Production Roadmaps & User Architecture'
  },
  {
    id: 'engineering',
    label: 'Engineering',
    code: 'CAP-03',
    description: 'Resilient cloud architecture, offline-tolerant data systems, security protocols, and scalable multi-tenant infrastructure built for high uptime.',
    deliverable: 'Production Software & Sovereign Infrastructure'
  },
  {
    id: 'design',
    label: 'Design',
    code: 'CAP-04',
    description: 'Brand identity systems, intuitive interfaces, responsive design languages, and accessibility-verified UX tailored for low-bandwidth environments.',
    deliverable: 'Design Tokens & Design Systems'
  },
  {
    id: 'operations',
    label: 'Operations',
    code: 'CAP-05',
    description: 'Corporate formation, tax posture, vendor integration, compliance governance, and day-to-day workflow telemetry to eliminate operational drag.',
    deliverable: 'Institutional Operating Framework'
  },
  {
    id: 'growth',
    label: 'Growth',
    code: 'CAP-06',
    description: 'Go-to-market orchestration, B2B sales development, customer acquisition loops, and distribution channel relationships across the continent.',
    deliverable: 'Distribution Engine & Pipeline'
  },
  {
    id: 'ai',
    label: 'AI Systems',
    code: 'CAP-07',
    description: 'Agentic workflows, proprietary data pipelines, contextual retrieval systems, and predictive modeling embedded directly into operational software.',
    deliverable: 'Autonomous Operating Telemetry'
  },
  {
    id: 'people',
    label: 'People',
    code: 'CAP-08',
    description: 'Venture Architect matching, core builder sourcing, incentive alignment frameworks, and founder team talent calibration.',
    deliverable: 'Specialized Pod Assembly'
  }
];

const ENTRY_STATES = [
  { id: 'idea', label: 'Idea', summary: 'Unvalidated concept or raw insight. Studio conducts thesis validation and evidence testing.' },
  { id: 'opportunity', label: 'Opportunity', summary: 'Identified market inefficiency. Studio builds commercial model and customer problem map.' },
  { id: 'prototype', label: 'Prototype', summary: 'Early functional software. Studio stresses technical architecture and user validation.' },
  { id: 'product', label: 'Product', summary: 'Active product seeking adoption. Studio deploys engineering and go-to-market pods.' },
  { id: 'early-venture', label: 'Early Venture', summary: 'Formed company with initial signals. Studio institutionalizes operations and governance.' },
  { id: 'operating-business', label: 'Operating Business', summary: 'Established enterprise seeking AI-native modernization or spin-out ventures.' }
];

export default function ActInfrastructure() {
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [activeStateIndex, setActiveStateIndex] = useState(0);
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const coreRef = useRef(null);

  const activeCap = CAPABILITIES[activeCapIndex];
  const activeState = ENTRY_STATES[activeStateIndex];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Reveal the central constellation as the user scrolls into Act II
      gsap.fromTo(
        coreRef.current,
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );

      gsap.fromTo(
        '.capability-satellite',
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.05,
          duration: 0.7,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="infrastructure-experience">
      <style>{`
        .infrastructure-experience {
          position: relative;
          background: #0F2725;
          color: #F5F4F1;
          padding: 100px 0 110px;
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
          overflow: hidden;
        }

        /* Gold Thread Guide through Act II */
        .thread-guide-vertical {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 2px;
          height: 70px;
          background: linear-gradient(180deg, rgba(184, 147, 63, 0.8), rgba(184, 147, 63, 0.15));
        }

        .infra-container {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Act Header Lockup */
        .infra-header {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 820px;
          margin-bottom: 56px;
        }

        .infra-tag {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #B8933F;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .infra-tag::before {
          content: '';
          display: inline-block;
          width: 14px;
          height: 2px;
          background: #B8933F;
        }

        .infra-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(34px, 4.4vw, 62px);
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: #F5F4F1;
          margin: 0;
          font-weight: 700;
        }

        .infra-title em {
          font-style: normal;
          color: #B8933F;
        }

        .infra-lead {
          font-size: clamp(16px, 1.18vw, 19px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.82);
          margin: 0;
        }

        /* Constellation Interactive Canvas */
        .infra-interactive-stage {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          align-items: stretch;
          background: rgba(24, 58, 55, 0.45);
          border: 1px solid rgba(184, 147, 63, 0.3);
          padding: 36px;
          position: relative;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
        }

        /* Left Side: The Venture Orbit */
        .orbit-surround-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .orbit-radar-field {
          position: relative;
          width: 100%;
          min-height: 380px;
          background: radial-gradient(circle at center, rgba(184, 147, 63, 0.08) 0%, rgba(15, 39, 37, 0.95) 70%);
          border: 1px dashed rgba(184, 147, 63, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        /* Radar Ring Hairlines */
        .radar-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(184, 147, 63, 0.15);
          pointer-events: none;
        }

        .ring-1 { width: 140px; height: 140px; }
        .ring-2 { width: 260px; height: 260px; }
        .ring-3 { width: 380px; height: 380px; border-style: dotted; }

        /* The Venture Core (Center of Orbit) */
        .venture-core-node {
          position: relative;
          z-index: 10;
          width: 130px;
          height: 130px;
          background: #183A37;
          border: 2px solid #B8933F;
          box-shadow: 0 0 30px rgba(184, 147, 63, 0.4);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 12px;
        }

        .venture-core-label {
          font-family: var(--font-display, inherit);
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F5F4F1;
        }

        .venture-core-sub {
          font-family: var(--font-mono, monospace);
          font-size: 9px;
          color: #B8933F;
          letter-spacing: 0.12em;
          margin-top: 4px;
        }

        /* 8 Surrounding Capabilities in a Responsive Grid */
        .satellites-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .capability-satellite {
          background: rgba(15, 39, 37, 0.8);
          border: 1px solid rgba(245, 244, 241, 0.15);
          padding: 14px 12px;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .capability-satellite:hover {
          border-color: #B8933F;
          background: rgba(184, 147, 63, 0.1);
          transform: translateY(-2px);
        }

        .capability-satellite.is-active {
          border-color: #B8933F;
          background: rgba(184, 147, 63, 0.18);
          box-shadow: inset 0 0 12px rgba(184, 147, 63, 0.25);
        }

        .satellite-code {
          font-family: var(--font-mono, monospace);
          font-size: 9px;
          color: #B8933F;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 4px;
        }

        .satellite-name {
          font-family: var(--font-display, inherit);
          font-size: 14px;
          font-weight: 700;
          color: #F5F4F1;
          display: block;
        }

        /* Right Side: Active Capability Detail & Flexible Starting States */
        .infra-detail-pane {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #183A37;
          border: 1px solid rgba(184, 147, 63, 0.35);
          padding: 30px;
        }

        .active-cap-docket {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cap-meta-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(245, 244, 241, 0.12);
          padding-bottom: 12px;
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          color: #B8933F;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .cap-big-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(26px, 2.2vw, 36px);
          font-weight: 700;
          color: #F5F4F1;
          margin: 0;
          line-height: 1.1;
        }

        .cap-desc-body {
          font-size: 15px;
          line-height: 1.65;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        .cap-deliverable-card {
          background: rgba(15, 39, 37, 0.9);
          border-left: 3px solid #B8933F;
          padding: 12px 16px;
          font-size: 13px;
          color: #F5F4F1;
        }

        .cap-deliverable-card strong {
          display: block;
          font-size: 10px;
          font-family: var(--font-mono, monospace);
          color: #B8933F;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        /* Flexible Starting States Tray */
        .entry-states-module {
          margin-top: 28px;
          border-top: 1px solid rgba(184, 147, 63, 0.2);
          padding-top: 20px;
        }

        .entry-title {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.7);
          margin-bottom: 12px;
          display: block;
        }

        .entry-states-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .entry-chip {
          padding: 6px 12px;
          background: rgba(15, 39, 37, 0.7);
          border: 1px solid rgba(245, 244, 241, 0.2);
          color: rgba(245, 244, 241, 0.8);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.18s ease;
        }

        .entry-chip:hover {
          border-color: #B8933F;
          color: #F5F4F1;
        }

        .entry-chip.is-active {
          background: #B8933F;
          border-color: #B8933F;
          color: #121817;
          font-weight: 700;
        }

        .entry-summary-callout {
          margin-top: 12px;
          font-size: 12px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.75);
          background: rgba(0, 0, 0, 0.2);
          padding: 8px 12px;
          border: 1px solid rgba(184, 147, 63, 0.2);
        }

        @media (max-width: 1024px) {
          .infra-interactive-stage {
            grid-template-columns: 1fr;
          }
          .satellites-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        @media (max-width: 680px) {
          .infra-interactive-stage {
            padding: 20px;
          }
          .satellites-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .orbit-radar-field {
            min-height: 260px;
          }
          .ring-3 { display: none; }
        }
      `}</style>

      {/* Gold Thread Guide entering from top */}
      <div className="thread-guide-vertical" aria-hidden="true" />

      <div className="infra-container">
        {/* Act Header */}
        <div className="infra-header">
          <div className="infra-tag">Venture Studio Architecture</div>
          <h2 className="infra-title">
            We surround the venture with <em>what it needs.</em>
          </h2>
          <p className="infra-lead">
            Companies fail when they lack specialized depth at critical inflection points.
            Ighodalo Labs does not give every venture a generic fixed team. We configure
            adaptive pods across eight specialized capabilities around the company.
          </p>
        </div>

        {/* Constellation Interactive Stage */}
        <div className="infra-interactive-stage">
          {/* Left: Central Orbit & Satellite Selector */}
          <div className="orbit-surround-wrapper">
            <div ref={orbitRef} className="orbit-radar-field">
              <div className="radar-ring ring-1" />
              <div className="radar-ring ring-2" />
              <div className="radar-ring ring-3" />

              {/* Central Venture Node */}
              <div ref={coreRef} className="venture-core-node">
                <span className="venture-core-label">The Venture</span>
                <span className="venture-core-sub">Core Execution</span>
              </div>
            </div>

            {/* 8 Capability Satellites */}
            <div className="satellites-grid">
              {CAPABILITIES.map((cap, idx) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveCapIndex(idx)}
                  className={`capability-satellite ${idx === activeCapIndex ? 'is-active' : ''}`}
                  aria-label={`View capability ${cap.label}`}
                >
                  <span className="satellite-code">{cap.code}</span>
                  <span className="satellite-name">{cap.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Active Capability Docket & Flexible Entry States */}
          <div className="infra-detail-pane">
            <div className="active-cap-docket">
              <div className="cap-meta-header">
                <span>Active Pod Capability</span>
                <span>{activeCap.code}</span>
              </div>

              <h3 className="cap-big-title">{activeCap.label}</h3>

              <p className="cap-desc-body">{activeCap.description}</p>

              <div className="cap-deliverable-card">
                <strong>Standard Studio Deliverable</strong>
                <span>{activeCap.deliverable}</span>
              </div>
            </div>

            {/* Flexible Starting States */}
            <div className="entry-states-module">
              <span className="entry-title">Ventures Enter At Any Level of Maturity</span>
              <div className="entry-states-chips">
                {ENTRY_STATES.map((state, idx) => (
                  <button
                    key={state.id}
                    type="button"
                    onClick={() => setActiveStateIndex(idx)}
                    className={`entry-chip ${idx === activeStateIndex ? 'is-active' : ''}`}
                  >
                    {state.label}
                  </button>
                ))}
              </div>

              <div className="entry-summary-callout">
                {activeState.summary}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
