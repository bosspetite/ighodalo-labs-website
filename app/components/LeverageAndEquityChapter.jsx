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
      'A person frames the question and a person decides what the answer means. AI only shortens the distance between the two. Accountability never moves to the machine.',
    steps: [
      { name: 'Human', foot: 'Frames the question', body: 'A person sets the question and the constraints worth working inside.' },
      { name: 'AI', foot: 'Runs the work', body: 'The work runs at speed. More tests, faster learning, fewer resources spent reaching proof.', key: true },
      { name: 'Human', foot: 'Decides what it means', body: 'A person decides what the answer means and carries the consequence of it.' }
    ]
  },
  {
    id: 'equity',
    tag: 'Builder Equity Credo',
    statement: 'Value creators share in the value they help create.',
    caption:
      'Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool, much like an employee share option pool. Meaningful contribution to a venture can earn you equity in it, agreed in writing with that venture.',
    steps: [
      { name: 'Kept', foot: "The founder's own equity", body: 'The founder keeps control of the company. Nothing here changes who leads it.' },
      { name: 'Shared pool', foot: 'A builder equity pool', body: 'Each venture is encouraged to keep a builder equity pool so contributors can share in the value they help create.', key: true },
      { name: 'Earned', foot: 'By measurable contribution', body: 'Equity is never automatic. Builders who make a meaningful contribution can earn ownership agreed in writing with that venture, alongside cash where available.' }
    ]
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
/*
  Three numbered columns carried the words but lost the shape, and the shape
  is the argument. Judgment is a loop: a person asks, the work runs, a person
  decides, and the asking starts again. Equity is a split: one holding divided
  by the person who already owns it.

  The text stays in HTML so it wraps properly at every width. Only the
  connective geometry is drawn, so the figure explains the relationship
  instead of decorating it.
*/

function LoopRail() {
  return (
    <svg className="sig-rail" viewBox="0 0 600 58" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <marker id="loop-tip" markerWidth="7" markerHeight="7" refX="5.4" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 z" fill="#B8933F" />
        </marker>
      </defs>
      <path
        d="M560 6 L560 30 Q560 44 546 44 L54 44 Q40 44 40 30 L40 10"
        fill="none"
        stroke="#B8933F"
        strokeWidth="1.2"
        markerEnd="url(#loop-tip)"
      />
    </svg>
  );
}

function SplitBar() {
  return (
    <svg className="sig-bar" viewBox="0 0 600 14" aria-hidden="true" preserveAspectRatio="none">
      <rect x="0" y="3" width="408" height="8" fill="#183A37" opacity="0.88" />
      <rect x="412" y="3" width="188" height="8" fill="#B8933F" />
    </svg>
  );
}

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

        /* Operating layer, from Company Profile slide 8 */
        .leverage-caps {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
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
          border: 1px solid rgba(24, 58, 55, 0.18);
          border-radius: 3px;
          padding: 9px 13px;
          font: 600 13px/1.3 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.02em;
          color: #183A37;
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
        /*
          One signal per row, not two side by side. Measured on the preview at
          1440px, the two-column version left each of the three steps about
          150px wide and the body copy broke after three words. Full width
          gives each step roughly 400px, which is what the reference studios
          use and what the copy needs to read as a sentence.
        */
        .leverage-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(44px, 5vw, 72px);
          max-width: 1180px;
        }

        .leverage-card {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.45fr);
          gap: clamp(28px, 4vw, 60px);
          align-items: start;
        }

        /*
          No panel. The figure is drawn straight onto the section ground, the
          way the deck does it. Boxing it in forest made two heavy slabs sit on
          top of a light section instead of belonging to it.
        */
        .leverage-figure {
          width: 100%;
          min-width: 0;
        }

        .sig-shape { display: block; }

        .sig-bar,
        .sig-rail {
          display: block;
          width: 100%;
        }

        .sig-bar { height: 14px; margin-bottom: 9px; }
        .sig-rail { height: 52px; margin-top: 2px; }

        .sig-shape-note {
          display: block;
          font: 700 10px/1.3 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .sig-shape-loop { margin-top: 4px; }

        .sig-shape-loop .sig-shape-note {
          text-align: center;
          margin-top: -14px;
        }

        /* the arc needs width to read. On a phone the columns stack, so the
           loop shortens rather than spanning nothing useful. */
        @media (max-width: 760px) {
          .sig-rail { height: 30px; }
          .sig-shape-loop .sig-shape-note { margin-top: -6px; text-align: left; }
        }

        .sig-steps {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .sig-step {
          display: flex;
          flex-direction: column;
          padding: 0 clamp(14px, 1.6vw, 26px);
          border-left: 1px solid rgba(24, 58, 55, 0.16);
          min-width: 0;
        }

        .sig-step:first-child {
          border-left: 0;
          padding-left: 0;
        }

        .sig-step-num {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(24, 58, 55, 0.55);
          margin: 0 0 6px;
        }

        .sig-step-name {
          font-family: 'Hanken Grotesk', Arial, sans-serif;
          font-size: clamp(18px, 1.7vw, 23px);
          font-weight: 700;
          letter-spacing: -0.015em;
          line-height: 1.15;
          color: #183A37;
          margin: 0 0 10px;
        }

        .sig-step-name.is-key {
          color: #7A5F1E;
        }

        .sig-step-body {
          margin: 0 0 16px;
          font-size: 14px;
          line-height: 1.6;
          color: #4A5052;
        }

        .sig-step-foot {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid rgba(24, 58, 55, 0.16);
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(24, 58, 55, 0.6);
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

          .leverage-card {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .leverage-figure {
            max-width: 100%;
          }

          .sig-steps {
            grid-template-columns: 1fr;
          }

          .sig-step {
            border-left: 0;
            border-top: 1px solid rgba(24, 58, 55, 0.16);
            padding: 20px 0 0;
          }

          .sig-step:first-child {
            border-top: 0;
            padding-top: 0;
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
          {SIGNALS.map((s) => (
            <article key={s.id} className="leverage-card">
              <div className="leverage-copy">
                <span className="leverage-signal-tag">{s.tag}</span>
                <h3 className="leverage-statement">{s.statement}</h3>
                <p className="leverage-caption">{s.caption}</p>
              </div>

              <div className="leverage-figure">
                {s.id === 'equity' && (
                  <div className="sig-shape">
                    <SplitBar />
                    <span className="sig-shape-note">One holding, divided by the person who owns it</span>
                  </div>
                )}

                <div className="sig-steps">
                  {s.steps.map((step, i) => (
                    <div className="sig-step" key={step.foot}>
                      <p className="sig-step-num">{String(i + 1).padStart(2, '0')}</p>
                      <h4 className={step.key ? 'sig-step-name is-key' : 'sig-step-name'}>{step.name}</h4>
                      <p className="sig-step-body">{step.body}</p>
                      <p className="sig-step-foot">{step.foot}</p>
                    </div>
                  ))}
                </div>

                {s.id === 'ai' && (
                  <div className="sig-shape sig-shape-loop">
                    <LoopRail />
                    <span className="sig-shape-note">And the asking starts again</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
