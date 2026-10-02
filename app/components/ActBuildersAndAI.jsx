'use client';

import { useState } from 'react';

const ROLES = [
  {
    id: 'founders',
    title: 'Founders & Venture Leads',
    badge: 'Vision & Conviction',
    summary: 'Entrepreneurs with deep domain conviction who want to build with structural backing rather than isolated risk. We co-build as true partners, never usurping founder autonomy.',
    engagement: 'Intake opens January 2027'
  },
  {
    id: 'builders',
    title: 'The Builders Network',
    badge: 'Specialized Execution',
    summary: 'Engineers, product designers, growth architects, and operators who deploy in adaptive pods to solve high-leverage challenges across active studio ventures.',
    engagement: 'Rolling membership intake'
  },
  {
    id: 'architects',
    title: 'Venture Architects',
    badge: 'Institutional Guidance',
    summary: 'Accomplished operators and veteran builders selected from the Builders Network who are invited to guide emerging ventures through critical inflection points.',
    engagement: 'By invitation from the network'
  }
];

const AI_LAYERS = [
  {
    code: 'SYS-01',
    name: 'Strategic Synthesis',
    role: 'Market & Thesis Scaffolding',
    detail: 'Automated synthesis of trade data, regulatory documents, and fragmented consumer indices across African jurisdictions to surface verified value pools.'
  },
  {
    code: 'SYS-02',
    name: 'Operational Telemetry',
    role: 'Execution Observability',
    detail: 'Live instrumented feedback loops tracking customer retention, unit cost variance, and technical health to alert pods before issues compound.'
  },
  {
    code: 'SYS-03',
    name: 'Agentic Workflows',
    role: 'High-Leverage Velocity',
    detail: 'Autonomous tooling that generates interface tokens, data connectors, and compliance documents so builders focus entirely on complex product logic.'
  },
  {
    code: 'SYS-04',
    name: 'Institutional Memory',
    role: 'Shared Architectural Knowledge',
    detail: 'Codified learnings, security policies, and battle-tested code patterns preserved across all studio ventures to prevent redundant mistakes.'
  }
];

export default function ActBuildersAndAI() {
  const [activeRole, setActiveRole] = useState(ROLES[0]);
  const [activeLayer, setActiveLayer] = useState(AI_LAYERS[0]);

  return (
    <section className="builders-ai-experience">
      <style>{`
        .builders-ai-experience {
          position: relative;
          background: #0F2725;
          color: #F5F4F1;
          padding: 100px 0 120px;
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
        }

        .builders-container {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Value Creators Credo Banner */
        .credo-banner {
          border: 1px solid rgba(184, 147, 63, 0.4);
          background: rgba(24, 58, 55, 0.6);
          padding: 48px 40px;
          margin-bottom: 72px;
          position: relative;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        }

        .credo-eyebrow {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #B8933F;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .credo-eyebrow::before {
          content: '';
          display: inline-block;
          width: 14px;
          height: 2px;
          background: #B8933F;
        }

        .credo-headline {
          font-family: var(--font-display, inherit);
          font-size: clamp(28px, 3.8vw, 54px);
          line-height: 1.08;
          letter-spacing: -0.04em;
          color: #F5F4F1;
          margin: 0;
          font-weight: 800;
        }

        .credo-headline span {
          color: #B8933F;
        }

        /* Part 1: Human Builders Grid */
        .builders-human-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: stretch;
          margin-bottom: 84px;
        }

        .builders-roles-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .role-interactive-card {
          background: rgba(24, 58, 55, 0.5);
          border: 1px solid rgba(245, 244, 241, 0.15);
          padding: 24px;
          cursor: pointer;
          transition: all 0.22s ease;
          text-align: left;
        }

        .role-interactive-card:hover {
          border-color: #B8933F;
          background: rgba(184, 147, 63, 0.1);
        }

        .role-interactive-card.is-active {
          border-color: #B8933F;
          background: rgba(24, 58, 55, 0.95);
          border-left: 4px solid #B8933F;
        }

        .role-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .role-card-title {
          font-family: var(--font-display, inherit);
          font-size: 20px;
          font-weight: 700;
          color: #F5F4F1;
          margin: 0;
        }

        .role-badge {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: #B8933F;
          text-transform: uppercase;
        }

        .role-card-summary {
          font-size: 14px;
          line-height: 1.55;
          color: rgba(245, 244, 241, 0.8);
          margin: 0 0 10px;
        }

        .role-card-engagement {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          color: rgba(184, 147, 63, 0.9);
          letter-spacing: 0.08em;
        }

        /* Human Photo Plate */
        .builders-photo-docket {
          position: relative;
          border: 1px solid rgba(184, 147, 63, 0.35);
          background: #183A37;
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        }

        .builders-photo-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 380px;
          overflow: hidden;
        }

        .builders-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: grayscale(12%) contrast(106%);
        }

        .builders-photo-meta {
          display: flex;
          justify-content: space-between;
          padding: 10px 14px;
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          color: rgba(245, 244, 241, 0.65);
          background: #0F2725;
        }

        /* Part 2: The AI-Native Operating Layer */
        .ai-operating-layer-block {
          background: #183A37;
          border: 1px solid rgba(184, 147, 63, 0.35);
          padding: 44px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
        }

        .ai-block-intro {
          max-width: 760px;
          margin-bottom: 36px;
        }

        .ai-block-eyebrow {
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

        .ai-block-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(26px, 2.8vw, 38px);
          font-weight: 700;
          color: #F5F4F1;
          margin: 0 0 12px;
          line-height: 1.1;
        }

        .ai-block-desc {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.82);
          margin: 0;
        }

        .ai-systems-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .ai-system-card {
          background: rgba(15, 39, 37, 0.7);
          border: 1px solid rgba(245, 244, 241, 0.12);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: all 0.2s ease;
        }

        .ai-system-card:hover {
          border-color: #B8933F;
          background: rgba(15, 39, 37, 0.95);
          transform: translateY(-2px);
        }

        .system-code {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          color: #B8933F;
          letter-spacing: 0.12em;
        }

        .system-name {
          font-family: var(--font-display, inherit);
          font-size: 16px;
          font-weight: 700;
          color: #F5F4F1;
        }

        .system-role {
          font-size: 12px;
          font-family: var(--font-mono, monospace);
          color: rgba(245, 244, 241, 0.6);
        }

        .system-detail {
          font-size: 13px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.8);
          margin: 0;
        }

        @media (max-width: 960px) {
          .builders-human-layout {
            grid-template-columns: 1fr;
          }
          .ai-systems-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .ai-operating-layer-block {
            padding: 28px;
          }
        }

        @media (max-width: 640px) {
          .ai-systems-grid {
            grid-template-columns: 1fr;
          }
          .credo-banner {
            padding: 28px 20px;
          }
        }
      `}</style>

      <div className="builders-container">
        {/* Value Creators Credo */}
        <div className="credo-banner">
          <div className="credo-eyebrow">Operating Principle</div>
          <h2 className="credo-headline">
            Value creators share in the value they <span>help create.</span>
          </h2>
        </div>

        {/* Part 1: Human Collaboration Architecture */}
        <div className="builders-human-layout">
          <div className="builders-roles-stack">
            {ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setActiveRole(role)}
                className={`role-interactive-card ${role.id === activeRole.id ? 'is-active' : ''}`}
              >
                <div className="role-header-row">
                  <h3 className="role-card-title">{role.title}</h3>
                  <span className="role-badge">{role.badge}</span>
                </div>
                <p className="role-card-summary">{role.summary}</p>
                <span className="role-card-engagement">{role.engagement}</span>
              </button>
            ))}
          </div>

          <div className="builders-photo-docket">
            <div className="builders-photo-wrapper">
              <img
                src="/images/next-company-tech-team.jpg"
                alt="Engineering and product builders collaborating in the Ighodalo Labs environment"
                className="builders-photo-img"
              />
            </div>
            <div className="builders-photo-meta">
              <span>Talent Infrastructure</span>
              <span>Lagos Engineering Pod</span>
            </div>
          </div>
        </div>

        {/* Part 2: The AI-Native Operating Layer */}
        <div className="ai-operating-layer-block">
          <div className="ai-block-intro">
            <div className="ai-block-eyebrow">The Operating Layer</div>
            <h3 className="ai-block-title">
              Human judgment multiplied by institutional intelligence.
            </h3>
            <p className="ai-block-desc">
              AI at Ighodalo Labs is not an assistant or a decorative interface. It is the
              infrastructural nervous system of the studio: synthesizing insights, monitoring
              operational telemetry, and preserving battle-tested execution knowledge.
            </p>
          </div>

          <div className="ai-systems-grid">
            {AI_LAYERS.map((sys) => (
              <div key={sys.code} className="ai-system-card">
                <span className="system-code">{sys.code}</span>
                <span className="system-name">{sys.name}</span>
                <span className="system-role">{sys.role}</span>
                <p className="system-detail">{sys.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
