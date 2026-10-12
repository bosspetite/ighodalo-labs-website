'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const STAGES = [
  {
    num: '01',
    name: 'Prospect',
    desc: 'Screening and relationship building with founders, ideas, and ventures.'
  },
  {
    num: '02',
    name: 'Explore',
    desc: 'Fast customer diagnosis and uncertainty validation to decide whether to build.'
  },
  {
    num: '03',
    name: 'Build',
    desc: 'Assembling capability, shipping software, and running bounded experiments.'
  },
  {
    num: '04',
    name: 'Scale',
    desc: 'Graduating the venture to grow under its own team through the route that fits.'
  }
];

export default function LifecycleChapter() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const flowRef = useRef(null);
  const evidenceRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      if (flowRef.current) {
        const rail = flowRef.current.querySelector('.flow-rail');
        const stages = flowRef.current.querySelectorAll('.flow-stage');

        if (rail) {
          gsap.fromTo(
            rail,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 1,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: flowRef.current,
                start: 'top 82%',
                toggleActions: 'play none none none'
              }
            }
          );
        }

        if (stages.length) {
          gsap.fromTo(
            stages,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: flowRef.current,
                start: 'top 82%',
                toggleActions: 'play none none none'
              }
            }
          );
        }
      }

      if (evidenceRef.current) {
        gsap.fromTo(
          evidenceRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: evidenceRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="lifecycle-section" aria-label="Studio Lifecycle">
      <style>{`
        .lifecycle-section {
          background: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: clamp(80px, 10vw, 140px) 0;
          position: relative;
        }

        .lifecycle-container {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
        }

        .section-tag {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin-bottom: 24px;
          display: block;
        }

        .lifecycle-headline {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.4vw, 56px);
          line-height: 1.15;
          letter-spacing: -0.03em;
          font-weight: 700;
          color: #F5F4F1;
          margin: 0 0 20px;
          max-width: 860px;
        }

        .lifecycle-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.25vw, 19.5px);
          line-height: 1.68;
          color: rgba(245, 244, 241, 0.88);
          max-width: 760px;
          margin: 0 0 clamp(44px, 5vw, 64px);
        }

        /* Lifecycle flow — Company Profile, slide 11 */
        .lifecycle-flow {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: clamp(20px, 2.6vw, 40px);
          margin-bottom: clamp(44px, 5vw, 68px);
        }

        .flow-rail {
          position: absolute;
          top: 6px;
          left: 0;
          right: 0;
          height: 1px;
          background: rgba(245, 244, 241, 0.22);
          pointer-events: none;
        }

        .flow-stage {
          position: relative;
          background: transparent;
          border: none;
          padding: 30px 0 0;
          margin: 0;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 7px;
          font: inherit;
          color: inherit;
        }

        .flow-node {
          position: absolute;
          top: 0;
          left: 0;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          box-sizing: border-box;
          background: #183A37;
          --gold-text: #C9A54E;
          border: 2px solid rgba(245, 244, 241, 0.55);
          transition: background-color 260ms cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 260ms cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 260ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .flow-stage:hover .flow-node {
          border-color: var(--gold-text, #7A5F1E);
        }

        .flow-stage.is-active .flow-node {
          background: #B8933F;
          border-color: var(--gold-text, #7A5F1E);
          box-shadow: 0 0 0 5px rgba(184, 147, 63, 0.16);
        }

        .flow-num {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--gold-text, #7A5F1E);
        }

        .flow-name {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(22px, 2.1vw, 30px);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: rgba(245, 244, 241, 0.55);
          transition: color 240ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .flow-stage:hover .flow-name,
        .flow-stage.is-active .flow-name {
          color: #F5F4F1;
        }

        .flow-desc {
          margin: 2px 0 0;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.6);
          transition: color 240ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .flow-stage.is-active .flow-desc {
          color: rgba(245, 244, 241, 0.9);
        }

        .flow-stage:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 6px;
        }

        /* Evidence gate — Company Profile, slide 11 */
        .evidence-band {
          display: grid;
          grid-template-columns: 0.9fr 2.1fr;
          gap: clamp(28px, 4vw, 56px);
          background: #102D2A;
          --gold-text: #C9A54E;
          border: 1px solid rgba(245, 244, 241, 0.08);
          padding: clamp(26px, 3.4vw, 44px);
        }

        .evidence-cadence {
          display: block;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin-bottom: 12px;
        }

        .evidence-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(20px, 1.9vw, 26px);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #F5F4F1;
        }

        .evidence-outcomes {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(20px, 2.4vw, 36px);
        }

        .evidence-outcome h3 {
          margin: 0 0 8px;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(17px, 1.5vw, 21px);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.005em;
          color: #F5F4F1;
        }

        .evidence-outcome p {
          margin: 0;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 14px;
          line-height: 1.55;
          color: rgba(245, 244, 241, 0.62);
        }

        @media (max-width: 900px) {
          .lifecycle-flow {
            grid-template-columns: 1fr;
            gap: 0;
            padding-left: 26px;
          }

          .flow-rail {
            top: 7px;
            bottom: 10px;
            left: 6px;
            right: auto;
            width: 1px;
            height: auto;
          }

          .flow-stage {
            padding: 0 0 26px;
          }

          .flow-stage:last-child {
            padding-bottom: 0;
          }

          .flow-node {
            left: -26px;
            top: 1px;
          }

          .evidence-band {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .evidence-outcomes {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        .lifecycle-link-row {
          margin-top: clamp(40px, 5vw, 64px);
          padding-top: 24px;
          border-top: 1px solid rgba(245, 244, 241, 0.14);
        }

        .lifecycle-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F5F4F1;
          text-decoration: none;
          position: relative;
          padding-bottom: 4px;
          transition: color 250ms ease;
        }

        .lifecycle-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 2px;
          background: #B8933F;
          transform-origin: left center;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lifecycle-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        .lifecycle-link:hover::after {
          transform: scaleX(1.08);
        }

        .lifecycle-link .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lifecycle-link:hover .cta-arrow {
          transform: translateX(4px);
        }

        .lifecycle-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }
      `}</style>

      <div className="lifecycle-container">
        <span className="section-tag">Lifecycle</span>

        <h2 ref={headlineRef} className="lifecycle-headline">
          Four stages. One disciplined route to scale.
        </h2>

        <p className="lifecycle-lead">
          We move ventures through defined stage gates. Progress is validated by empirical evidence rather than theoretical projection.
        </p>

        {/* Stage rail — Company Profile, slide 11 */}
        <div
          ref={flowRef}
          className="lifecycle-flow"
          role="tablist"
          aria-label="Venture lifecycle stages"
        >
          <span className="flow-rail" aria-hidden="true" />

          {STAGES.map((s, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`flow-stage ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="flow-node" aria-hidden="true" />
                <span className="flow-num">{s.num}</span>
                <span className="flow-name">{s.name}</span>
                <span className="flow-desc">{s.desc}</span>
              </button>
            );
          })}
        </div>

        {/* Evidence gate — Company Profile, slide 11 */}
        <div ref={evidenceRef} className="evidence-band">
          <div>
            <span className="evidence-cadence">Every 90 days, at least</span>
            <p className="evidence-title">Evidence decides what happens next.</p>
          </div>

          <div className="evidence-outcomes">
            <div className="evidence-outcome">
              <h3>Ship</h3>
              <p>Graduate from intensive support.</p>
            </div>
            <div className="evidence-outcome">
              <h3>Iterate</h3>
              <p>Run another bounded experiment.</p>
            </div>
            <div className="evidence-outcome">
              <h3>Kill</h3>
              <p>Stop the thesis. Not the founder.</p>
            </div>
          </div>
        </div>

        {/* Explore Process Router Link */}
        <div className="lifecycle-link-row">
          <Link href="/how-it-works#studio-progression" className="lifecycle-link">
            <span>Explore our process</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
