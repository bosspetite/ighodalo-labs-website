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

/*
  The two examples the Company Profile cites, with the founder behind each one.

  Neither founder has a portrait. The Company Profile deck does not contain one
  and none is available, so none is invented or substituted. With no photo the
  card drops the image column entirely and lets the figure carry it, because two
  initial-only squares side by side read as missing assets rather than design.

  Set `photo` to a file in public/images/people/ and the portrait column returns,
  at the same size and treatment as the team page.
*/
const PROOF = [
  {
    venture: 'Venture Library',
    founder: 'Christian Sada',
    photo: null,
    span: '3 days',
    what: 'One builder and an AI assistant built and tested a working AI memory system.'
  },
  {
    venture: 'Qualify Africa',
    founder: 'Shalom Sunny',
    photo: null,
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
      'A person frames the question and a person decides what the answer means. AI only shortens the distance between the two. Accountability never moves to the machine.'
  },
  {
    id: 'equity',
    tag: 'Builder Equity Credo',
    statement: 'Value creators share in the value they help create.',
    caption:
      'The founder sets aside part of their own equity as a builder pool. Builders earn from it by contribution, so ownership follows the work rather than the job title.'
  }
];

/*
  The two signal cards are drawn figures, not photographs. A photograph of a
  person at a laptop cannot show who decides what.

  They are deliberately different shapes. The first is a loop, because judgment
  returns to the front and asks again. The second is a split, because the
  founder divides something they already own. Giving them the same shape made
  them read as the same diagram printed twice.

  Both sit directly on the section ground. Boxing them in dark panels made them
  look like images dropped onto the page instead of part of it.
*/
function JudgmentLoopFigure() {
  const STAGES = [
    { x: 10, role: 'HUMAN', l1: 'Frames the', l2: 'question' },
    { x: 150, role: 'AI', l1: 'Runs the work', l2: 'at speed' },
    { x: 290, role: 'HUMAN', l1: 'Decides what', l2: 'it means' }
  ];

  return (
    <svg
      className="sig-figure"
      viewBox="0 0 400 180"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A loop. A person frames the question, AI runs the work at speed, then a person decides what it means. An arc returns from the end back to the start, where the next question is asked more sharply."
    >
      {STAGES.map((s, i) => {
        const centre = s.x + 48;
        const gold = s.role === 'AI';
        return (
          <g key={i}>
            <text className="sig-idx" x={s.x} y={12}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <rect
              className={gold ? 'sig-box-gold' : 'sig-box'}
              x={s.x}
              y={22}
              width={96}
              height={46}
              rx={2}
            />
            <text
              className={gold ? 'sig-role-dark' : 'sig-role'}
              x={centre}
              y={50}
              textAnchor="middle"
            >
              {s.role}
            </text>
            <text className="sig-note" x={centre} y={90} textAnchor="middle">
              {s.l1}
            </text>
            <text className="sig-note" x={centre} y={103} textAnchor="middle">
              {s.l2}
            </text>
          </g>
        );
      })}

      <path className="sig-flow" d="M 112 45 H 142" />
      <polygon className="sig-arrow" points="146,45 139,41.5 139,48.5" />
      <path className="sig-flow" d="M 252 45 H 282" />
      <polygon className="sig-arrow" points="286,45 279,41.5 279,48.5" />

      {/*
        The return arc runs outside the label columns, not through them. Its
        legs sit at x=6 and x=394, clear of the centred captions beneath each
        box, and it dips below them before coming back up.
      */}
      <path className="sig-loop" d="M 394 70 C 394 148, 6 148, 6 70" />
      <polygon className="sig-arrow-gold" points="6,62 2,70 10,70" />
      <text className="sig-loop-label" x={200} y={170} textAnchor="middle">
        and the next question is a sharper one
      </text>
    </svg>
  );
}

function BuilderPoolFigure() {
  return (
    <svg
      className="sig-figure"
      viewBox="0 0 400 150"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A split. The founder's own equity divides in two. The larger part stays with the founder, who keeps control. The other part becomes a builder pool, which builders earn from by contribution and receive through vesting."
    >
      <text className="sig-idx" x={6} y={12}>
        THE FOUNDER&rsquo;S OWN EQUITY
      </text>

      {/* the stem divides once */}
      <path className="sig-flow" d="M 12 26 V 118" />

      <path className="sig-flow" d="M 12 46 H 42" />
      <polygon className="sig-arrow" points="46,46 39,42.5 39,49.5" />
      <text className="sig-role" x={56} y={44}>
        KEPT
      </text>
      <text className="sig-note" x={56} y={62}>
        The founder keeps control
      </text>

      <path className="sig-flow" d="M 12 118 H 42" />
      <polygon className="sig-arrow" points="46,118 39,114.5 39,121.5" />

      <rect className="sig-box-gold" x="56" y="96" width="112" height="44" rx={2} />
      <text className="sig-role-dark" x={112} y={114} textAnchor="middle">
        BUILDER
      </text>
      <text className="sig-role-dark" x={112} y={130} textAnchor="middle">
        POOL
      </text>

      <path className="sig-flow" d="M 172 118 H 202" />
      <polygon className="sig-arrow" points="206,118 199,114.5 199,121.5" />
      <text className="sig-note" x={216} y={114}>
        Earned by contribution
      </text>
      <text className="sig-note" x={216} y={128}>
        Released by vesting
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

        /*
          Same badge box as the builder cards on the team page: 150px, contained
          in a padded card, so a face here reads at the same weight as a face
          there. A founder without a portrait shows the monogram instead.
        */
        .leverage-proof-item {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
          align-items: start;
          background: #F5F4F1;
          border: 1px solid rgba(24, 58, 55, 0.14);
          border-radius: 2px;
          padding: 20px;
          min-width: 0;
        }

        /* the image column exists only when there is an image to put in it */
        .leverage-proof-item:has(.leverage-proof-badge) {
          grid-template-columns: 150px minmax(0, 1fr);
        }

        @media (max-width: 860px) {
          .leverage-proof-item:has(.leverage-proof-badge) {
            grid-template-columns: 110px minmax(0, 1fr);
            gap: 16px;
          }
          .leverage-proof-badge { width: 110px; height: 110px; }
        }

        .leverage-proof-badge {
          display: block;
          width: 150px;
          height: 150px;
          border-radius: 2px;
          background: #183A37;
          color: #C9A54E;
          flex-shrink: 0;
        }

        img.leverage-proof-badge {
          object-fit: cover;
          object-position: center 22%;
        }

        .leverage-proof-founder {
          display: block;
          margin: 0 0 10px;
          font-size: 14px;
          line-height: 1.4;
          color: #4A5052;
        }

        .leverage-proof-span {
          display: block;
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
          gap: 22px;
        }

        /*
          No panel. The figure is drawn straight onto the section ground, the
          way the deck does it. Boxing it in forest made two heavy slabs sit on
          top of a light section instead of belonging to it.
        */
        .leverage-figure {
          width: 100%;
          padding-top: 20px;
          border-top: 1px solid rgba(24, 58, 55, 0.16);
        }

        .sig-figure {
          width: 100%;
          height: auto;
          display: block;
          overflow: visible;
        }

        /*
          Strokes carry meaning here, so they clear 3:1 against #EDEBE6.
          Forest at 0.60 gives 3.47:1. Anything lighter failed.
        */
        .sig-box { fill: none; stroke: rgba(24, 58, 55, 0.6); stroke-width: 1; }
        .sig-box-gold { fill: #B8933F; stroke: rgba(24, 58, 55, 0.6); stroke-width: 1; }
        .sig-flow { fill: none; stroke: rgba(24, 58, 55, 0.6); stroke-width: 1; }
        .sig-loop { fill: none; stroke: #7A5F1E; stroke-width: 1.25; stroke-dasharray: 4 4; }
        .sig-arrow { fill: rgba(24, 58, 55, 0.78); }
        .sig-arrow-gold { fill: #7A5F1E; }
        .sig-rule { stroke: rgba(24, 58, 55, 0.16); stroke-width: 1; }

        .sig-idx {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          fill: #7A5F1E;
        }

        .sig-role {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          fill: #183A37;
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
          fill: #4A5052;
        }

        .sig-loop-label {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 10.5px;
          fill: #7A5F1E;
        }

        .sig-foot {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: 10px;
          fill: #4A5052;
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
          padding-top: 18px;
          border-top: 2px solid rgba(24, 58, 55, 0.28);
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
                {pr.photo && (
                  <img
                    className="leverage-proof-badge"
                    src={pr.photo}
                    alt={pr.founder}
                    width="150"
                    height="150"
                    loading="lazy"
                  />
                )}
                <div>
                  <span className="leverage-proof-span">{pr.span}</span>
                  <h3 className="leverage-proof-venture">{pr.venture}</h3>
                  <span className="leverage-proof-founder">{pr.founder}</span>
                  <p className="leverage-proof-what">{pr.what}</p>
                </div>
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
                <div className="leverage-copy">
                  <span className="leverage-signal-tag">{s.tag}</span>
                  <h3 className="leverage-statement">{s.statement}</h3>
                  <p className="leverage-caption">{s.caption}</p>
                </div>

                <div className="leverage-figure">
                  <Figure />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
