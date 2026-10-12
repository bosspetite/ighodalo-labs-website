'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const LAYERS = [
  { id: 'founder', label: 'Founder', note: 'Leads and stays accountable' },
  { id: 'pod', label: 'Venture Pod', note: 'Capability around the constraint' },
  { id: 'os', label: 'Studio Operating System', note: 'AI and shared infrastructure' }
];

const CAPABILITIES = [
  'Test more',
  'Learn faster',
  'Document better',
  'Build with fewer resources'
];

const PROOF = [
  {
    venture: 'Venture Library',
    span: '3 days',
    what: 'One builder and an AI assistant built and tested a working AI memory system.'
  },
  {
    venture: 'Qualify Africa',
    span: '3 days',
    what: 'Concept to a working site, now carrying over 2,000 free listings.'
  }
];

const SIGNALS = [
  {
    id: 'ai',
    tag: 'The AI Operating Layer',
    statement: 'Human judgment leads. AI accelerates the work.',
    caption:
      'A person frames the question and a person decides what the answer means. AI only shortens the distance between the two.'
  },
  {
    id: 'equity',
    tag: 'Builder Equity Credo',
    statement: 'Value creators share in the value they help create.',
    caption:
      'The founder sets aside part of their own equity as a builder pool. Builders earn from it by contribution, not by title.'
  }
];

/*
  The two signal cards used to carry stock photographs. A photograph of a person
  at a laptop cannot show who decides what, so both are now drawn figures that
  state the model directly, in the deck's own visual language.
*/
function JudgmentLoopFigure() {
  const STAGES = [
    { x: 10, role: 'HUMAN', l1: 'Frames the', l2: 'question' },
    { x: 148, role: 'AI', l1: 'Runs the work', l2: 'at speed' },
    { x: 286, role: 'HUMAN', l1: 'Decides what', l2: 'it means' }
  ];

  return (
    <svg
      className="sig-figure"
      viewBox="0 0 400 190"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A three stage loop. A person frames the question, AI runs the work at speed, then a person decides what it means. The loop returns to the person, who asks a sharper question next time. Accountability stays with the person."
    >
      {STAGES.map((s, i) => {
        const centre = s.x + 52;
        const gold = s.role === 'AI';
        return (
          <g key={i}>
            <text className="sig-idx" x={s.x} y={20}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <rect
              className={gold ? 'sig-box-gold' : 'sig-box'}
              x={s.x}
              y={30}
              width={104}
              height={50}
              rx={2}
            />
            <text
              className={gold ? 'sig-role-dark' : 'sig-role'}
              x={centre}
              y={60}
              textAnchor="middle"
            >
              {s.role}
            </text>
            <text className="sig-note" x={centre} y={102} textAnchor="middle">
              {s.l1}
            </text>
            <text className="sig-note" x={centre} y={116} textAnchor="middle">
              {s.l2}
            </text>
          </g>
        );
      })}

      {/* forward connectors */}
      <path className="sig-flow" d="M 112 55 H 142" />
      <polygon className="sig-arrow" points="146,55 139,51.5 139,58.5" />
      <path className="sig-flow" d="M 250 55 H 280" />
      <polygon className="sig-arrow" points="284,55 277,51.5 277,58.5" />

      {/* the return loop: judgment re-enters at the front */}
      <path className="sig-flow-loop" d="M 338 130 V 152 H 62 V 136" />
      <polygon className="sig-arrow-gold" points="62,130 58.5,137 65.5,137" />
      <text className="sig-loop-label" x={200} y={168} textAnchor="middle">
        the next question is a sharper one
      </text>

      <line className="sig-rule" x1="0" y1="178" x2="400" y2="178" />
      <text className="sig-foot" x={0} y={192}>
        Accountability never moves to the machine.
      </text>
    </svg>
  );
}

function BuilderPoolFigure() {
  const STAGES = [
    { x: 10, role: 'BUILDER', l1: 'Brings real', l2: 'capability' },
    { x: 148, role: null, l1: 'Set aside by', l2: 'the founder' },
    { x: 286, role: 'OWNERSHIP', l1: 'Vests with', l2: 'contribution' }
  ];

  return (
    <svg
      className="sig-figure"
      viewBox="0 0 400 190"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A three stage flow. A builder brings real capability. The founder sets aside part of their own equity as a builder pool. Ownership vests with contribution. The founder keeps control throughout, and ownership follows contribution rather than title."
    >
      {STAGES.map((s, i) => {
        const centre = s.x + 52;
        const gold = s.role === null;
        return (
          <g key={i}>
            <text className="sig-idx" x={s.x} y={20}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <rect
              className={gold ? 'sig-box-gold' : 'sig-box'}
              x={s.x}
              y={30}
              width={104}
              height={50}
              rx={2}
            />
            {gold ? (
              <>
                <text className="sig-role-dark" x={centre} y={51} textAnchor="middle">
                  BUILDER
                </text>
                <text className="sig-role-dark" x={centre} y={66} textAnchor="middle">
                  POOL
                </text>
              </>
            ) : (
              <text className="sig-role" x={centre} y={60} textAnchor="middle">
                {s.role}
              </text>
            )}
            <text className="sig-note" x={centre} y={102} textAnchor="middle">
              {s.l1}
            </text>
            <text className="sig-note" x={centre} y={116} textAnchor="middle">
              {s.l2}
            </text>
          </g>
        );
      })}

      <path className="sig-flow" d="M 112 55 H 142" />
      <polygon className="sig-arrow" points="146,55 139,51.5 139,58.5" />
      <path className="sig-flow" d="M 250 55 H 280" />
      <polygon className="sig-arrow" points="284,55 277,51.5 277,58.5" />

      {/* control does not change hands at any stage */}
      <path className="sig-flow-loop" d="M 62 136 V 148 H 338 V 136" />
      <text className="sig-loop-label" x={200} y={168} textAnchor="middle">
        the founder keeps control throughout
      </text>

      <line className="sig-rule" x1="0" y1="178" x2="400" y2="178" />
      <text className="sig-foot" x={0} y={192}>
        Ownership follows contribution, not title.
      </text>
    </svg>
  );
}

const FIGURES = {
  ai: JudgmentLoopFigure,
  equity: BuilderPoolFigure
};

export default function LeverageAndEquityChapter() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const diagramRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: headlineRef.current, start: 'top 85%', toggleActions: 'play none none none' }
          }
        );
      }

      if (diagramRef.current) {
        const rings = diagramRef.current.querySelectorAll('.ring');
        const marks = diagramRef.current.querySelectorAll('.ring-label, .ring-core, .ring-core-text');
        const rows = diagramRef.current.querySelectorAll('.layer-row');

        gsap.fromTo(
          rings,
          { opacity: 0, scale: 0.82, transformOrigin: '50% 50%' },
          {
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: { trigger: diagramRef.current, start: 'top 82%', toggleActions: 'play none none none' }
          }
        );

        gsap.fromTo(
          marks,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: { trigger: diagramRef.current, start: 'top 82%', toggleActions: 'play none none none' }
          }
        );

        gsap.fromTo(
          rows,
          { opacity: 0, x: 18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            delay: 0.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: diagramRef.current, start: 'top 82%', toggleActions: 'play none none none' }
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.querySelectorAll('.leverage-card'),
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 86%', toggleActions: 'play none none none' }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="leverage-section" aria-label="Leverage and Builder Equity">
      <style>{`
        .leverage-section {
          background: #EDEBE6;
          color: #1C1C1C;
          padding: clamp(80px, 10vw, 130px) 0;
          position: relative;
        }

        .leverage-container {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
        }

        .leverage-tag {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin-bottom: 24px;
          display: block;
        }

        .leverage-headline {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.4vw, 54px);
          line-height: 1.13;
          letter-spacing: -0.035em;
          font-weight: 700;
          color: #183A37;
          margin: 0 0 18px;
          max-width: 900px;
        }

        .leverage-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.25vw, 19.5px);
          line-height: 1.65;
          color: #4A5052;
          max-width: 720px;
          margin: 0 0 clamp(48px, 5.5vw, 76px);
        }

        /* Operating-layer diagram — Company Profile, slide 8 */
        .leverage-caps {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1px;
          background: rgba(24, 58, 55, 0.14);
          border: 1px solid rgba(24, 58, 55, 0.14);
          list-style: none;
          margin: 0 0 clamp(28px, 3.4vw, 40px);
          padding: 0;
          max-width: 860px;
        }

        @media (max-width: 760px) {
          .leverage-caps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        .leverage-caps li {
          background: #F5F4F1;
          padding: 16px 18px;
          font: 600 13.5px/1.35 'Space Grotesk', monospace, sans-serif;
          color: #183A37;
          min-height: 58px;
          display: flex;
          align-items: center;
        }

        .leverage-proof {
          border-top: 1px solid rgba(24, 58, 55, 0.28);
          padding-top: 26px;
          margin-bottom: clamp(44px, 5vw, 66px);
          max-width: 860px;
        }

        .leverage-proof-tag {
          display: block;
          margin-bottom: 20px;
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .leverage-proof-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(24px, 4vw, 48px);
        }

        @media (max-width: 700px) {
          .leverage-proof-grid { grid-template-columns: 1fr; gap: 26px; }
        }

        .leverage-proof-span {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(34px, 3.8vw, 48px);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.04em;
          color: var(--gold-text, #7A5F1E);
          font-variant-numeric: tabular-nums;
        }

        .leverage-proof-venture {
          margin: 10px 0 6px;
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #183A37;
        }

        .leverage-proof-what {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #4A5052;
        }

        .leverage-proof-note {
          margin: 26px 0 0;
          padding-top: 18px;
          border-top: 1px solid rgba(24, 58, 55, 0.12);
          font-size: 15.5px;
          line-height: 1.6;
          font-weight: 600;
          color: #183A37;
        }

        .leverage-diagram {
          display: grid;
          grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
          gap: clamp(32px, 5vw, 76px);
          align-items: center;
          padding-bottom: clamp(48px, 5.5vw, 76px);
          margin-bottom: clamp(48px, 5.5vw, 76px);
          border-bottom: 1px solid rgba(24, 58, 55, 0.16);
        }

        .ring-figure {
          width: 100%;
          max-width: 420px;
          height: auto;
          display: block;
        }

        .ring {
          fill: none;
        }

        .ring-outer { stroke: rgba(24, 58, 55, 0.26); stroke-width: 1; }
        .ring-mid   { stroke: rgba(24, 58, 55, 0.45); stroke-width: 1; }
        .ring-core  { fill: #B8933F; }

        .ring-label {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          fill: rgba(24, 58, 55, 0.72);
        }

        .ring-sub {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 11.5px;
          fill: rgba(24, 58, 55, 0.62);
        }

        .ring-core-text {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 16px;
          font-weight: 600;
          fill: #183A37;
        }

        .layer-list {
          display: flex;
          flex-direction: column;
        }

        .layer-row {
          display: grid;
          grid-template-columns: 26px minmax(0, 1fr);
          gap: 16px;
          padding: clamp(14px, 1.6vw, 19px) 0;
          border-top: 1px solid rgba(24, 58, 55, 0.14);
        }

        .layer-row:last-child {
          border-bottom: 1px solid rgba(24, 58, 55, 0.14);
        }

        .layer-index {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--gold-text, #7A5F1E);
          padding-top: 4px;
        }

        .layer-label {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(18px, 1.6vw, 22px);
          font-weight: 600;
          letter-spacing: -0.015em;
          color: #183A37;
          margin: 0 0 4px;
        }

        .layer-body {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14.5px;
          line-height: 1.55;
          color: #4A5052;
          margin: 0;
        }

        /* Two signals, each with its own photograph */
        .leverage-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(28px, 4vw, 56px);
          max-width: 980px;
        }

        .leverage-card {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .leverage-figure {
          position: relative;
          width: 100%;
          max-width: 440px;
          padding: 22px 20px 20px;
          border-radius: 3px;
          background: #183A37;
          --gold-text: #C9A54E;
          border: 1px solid rgba(24, 58, 55, 0.12);
        }

        .sig-figure {
          width: 100%;
          height: auto;
          display: block;
          overflow: visible;
        }

        .sig-box { fill: none; stroke: rgba(245, 244, 241, 0.44); stroke-width: 1; }
        .sig-box-gold { fill: #B8933F; stroke: none; }
        .sig-flow { fill: none; stroke: rgba(245, 244, 241, 0.44); stroke-width: 1; }
        .sig-flow-loop { fill: none; stroke: rgba(201, 165, 78, 0.62); stroke-width: 1; stroke-dasharray: 3 4; }
        .sig-arrow { fill: rgba(245, 244, 241, 0.52); }
        .sig-arrow-gold { fill: #C9A54E; }
        .sig-rule { stroke: rgba(245, 244, 241, 0.16); stroke-width: 1; }

        .sig-idx {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          fill: #C9A54E;
        }

        .sig-role {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          fill: #F5F4F1;
        }

        .sig-role-dark {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          fill: #102C2B;
        }

        .sig-note {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 10.5px;
          fill: rgba(245, 244, 241, 0.84);
        }

        .sig-loop-label {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 10px;
          fill: #C9A54E;
        }

        .sig-foot {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 10px;
          fill: rgba(245, 244, 241, 0.62);
        }

        .leverage-caption {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: #4A5052;
        }

        .leverage-copy {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 16px;
          border-top: 1px solid rgba(24, 58, 55, 0.18);
        }

        .leverage-signal-tag {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .leverage-statement {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(19px, 1.7vw, 24px);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.3;
          color: #183A37;
          margin: 0;
        }

        @media (max-width: 900px) {
        .leverage-diagram {
            grid-template-columns: 1fr;
            gap: 36px;
            justify-items: center;
          }

          .layer-list {
            width: 100%;
          }
        }

        @media (max-width: 860px) {
          .leverage-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .leverage-figure {
            max-width: 100%;
          }
        }
      `}</style>

      <div className="leverage-container">
        <span className="leverage-tag">Leverage &amp; Ownership</span>

        <h2 ref={headlineRef} className="leverage-headline">
          AI lowers the cost of proof.
        </h2>

        <p className="leverage-lead">
          When proof is expensive a studio can only afford a few bets, and each one carries so much sunk cost
          that stopping becomes hard. When proof is cheap it can run more experiments, stop the ones that fail
          sooner, and put its people where judgment actually matters.
        </p>

        <ul className="leverage-caps">
          {CAPABILITIES.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <div className="leverage-proof">
          <span className="leverage-proof-tag">Two real examples</span>
          <div className="leverage-proof-grid">
            {PROOF.map((pr) => (
              <div key={pr.venture} className="leverage-proof-item">
                <span className="leverage-proof-span">{pr.span}</span>
                <h3 className="leverage-proof-venture">{pr.venture}</h3>
                <p className="leverage-proof-what">{pr.what}</p>
              </div>
            ))}
          </div>
          <p className="leverage-proof-note">
            AI increases leverage. Human judgment stays accountable for what the work means.
          </p>
        </div>

        <div ref={diagramRef} className="leverage-diagram">
          <svg
            className="ring-figure"
            viewBox="0 0 340 372"
            role="img"
            aria-label="Concentric diagram: the Founder at the centre, the Venture Pod around them, and the Studio Operating System of core team, Builders Network, AI and shared infrastructure underneath."
          >
            <circle className="ring ring-outer" cx="170" cy="168" r="150" />
            <circle className="ring ring-mid" cx="170" cy="168" r="100" />
            <circle className="ring-core" cx="170" cy="168" r="52" />

            <text className="ring-label" x="170" y="36" textAnchor="middle">
              Studio Operating System
            </text>
            <text className="ring-label" x="170" y="86" textAnchor="middle">
              Venture Pod
            </text>
            <text className="ring-core-text" x="170" y="174" textAnchor="middle">
              Founder
            </text>

            <text className="ring-sub" x="170" y="344" textAnchor="middle">
              Core team · Builders Network
            </text>
            <text className="ring-sub" x="170" y="362" textAnchor="middle">
              AI · Shared infrastructure
            </text>
          </svg>

          <div className="layer-list">
            {LAYERS.map((l, i) => (
              <div key={l.id} className="layer-row">
                <span className="layer-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="layer-label">{l.label}</h3>
                  <p className="layer-body">{l.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="leverage-grid">
          {SIGNALS.map((s) => {
            const Figure = FIGURES[s.id];
            return (
              <article key={s.id} className="leverage-card">
                <div className="leverage-figure">
                  <Figure />
                </div>

                <div className="leverage-copy">
                  <span className="leverage-signal-tag">{s.tag}</span>
                  <h3 className="leverage-statement">{s.statement}</h3>
                  <p className="leverage-caption">{s.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
