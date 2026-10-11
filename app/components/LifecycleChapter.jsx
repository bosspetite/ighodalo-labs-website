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
  const activeStage = STAGES[activeIdx];
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const visualRef = useRef(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!visualRef.current) return;
    const planes = visualRef.current.querySelectorAll('.arch-plane');
    const seams = visualRef.current.querySelectorAll('.arch-seam');

    gsap.fromTo(
      planes,
      { opacity: 0, scale: 0.94, y: 14 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' }
    );

    gsap.fromTo(
      seams,
      { opacity: 0, scaleY: 0.3, transformOrigin: 'center center' },
      { opacity: 1, scaleY: 1, duration: 0.55, ease: 'power2.inOut', delay: 0.1 }
    );
  }, [activeIdx]);

  return (
    <section ref={sectionRef} className="lifecycle-section" aria-label="Studio Lifecycle">
      <style>{`
        .lifecycle-section {
          background: #183A37;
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
          color: #B8933F;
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

        /* 2-Column Responsive Layout */
        .lifecycle-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(36px, 5vw, 72px);
          align-items: center;
        }

        @media (max-width: 960px) {
          .lifecycle-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        .stage-tabs {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .stage-tab-btn {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(245, 244, 241, 0.14);
          padding: 20px 0;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: border-bottom-color 250ms ease, background-color 250ms ease;
          width: 100%;
        }

        .stage-tab-btn:hover {
          border-bottom-color: rgba(184, 147, 63, 0.6);
        }

        .stage-tab-btn.is-active {
          border-bottom-color: #B8933F;
        }

        .tab-header {
          display: flex;
          align-items: baseline;
          gap: 16px;
        }

        .tab-number {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: #B8933F;
        }

        .tab-title {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(24px, 2.4vw, 36px);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          color: rgba(245, 244, 241, 0.5);
          transition: color 200ms ease;
        }

        .stage-tab-btn.is-active .tab-title {
          color: #F5F4F1;
        }

        .tab-desc {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 15.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.88);
          margin: 4px 0 0;
          max-width: 620px;
          display: none;
        }

        .stage-tab-btn.is-active .tab-desc {
          display: block;
        }

        /* Right Column: Architectural Vector Illustrations */
        .stage-visual-container {
          position: relative;
          width: 100%;
          aspect-ratio: 540 / 400;
          min-height: 320px;
          background: #102D2A;
          border-radius: 2px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          box-sizing: border-box;
          border: 1px solid rgba(245, 244, 241, 0.08);
        }

        .stage-svg-stage {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stage-svg {
          width: 100%;
          height: 100%;
          max-height: 340px;
          overflow: visible;
        }

        .arch-plane {
          transform-origin: center center;
          transition: fill 250ms ease;
        }

        .arch-seam {
          transform-origin: center center;
        }

        .stage-caption-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid rgba(245, 244, 241, 0.1);
        }

        .stage-caption-text {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.65);
        }

        .stage-caption-index {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #B8933F;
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
          color: #B8933F;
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

        <div className="lifecycle-grid">
          {/* Left: Interactive Stage Tabs */}
          <div className="stage-tabs" role="tablist" aria-label="Stages">
            {STAGES.map((s, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={s.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`stage-tab-btn ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="tab-header">
                    <span className="tab-number">{s.num}</span>
                    <span className="tab-title">{s.name}</span>
                  </div>
                  <p className="tab-desc">{s.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Architectural Vector Visual Family */}
          <div ref={visualRef} className="stage-visual-container">
            <div className="stage-svg-stage">
              {activeIdx === 0 && (
                /* Stage 01: Prospect: Opportunity entering the studio threshold */
                <svg className="stage-svg" viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Prospect stage architectural illustration">
                  <polygon className="arch-plane" points="160,180 500,120 460,360 120,360" fill="#102D2A" />
                  <polygon className="arch-plane" points="30,70 280,30 240,240 10,230" fill="#244D48" />
                  <polygon className="arch-plane" points="150,110 370,80 330,300 110,290" fill="#2B5751" opacity="0.9" />
                  <line className="arch-seam" x1="130" y1="40" x2="380" y2="340" stroke="#B8933F" strokeWidth="2.5" strokeDasharray="5 3" />
                  <circle className="arch-seam" cx="255" cy="190" r="5" fill="#B8933F" />
                </svg>
              )}

              {activeIdx === 1 && (
                /* Stage 02: Explore: Testing, investigation and convergence */
                <svg className="stage-svg" viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Explore stage architectural illustration">
                  <polygon className="arch-plane" points="60,160 480,100 440,360 40,360" fill="#102D2A" />
                  <polygon className="arch-plane" points="100,60 380,40 330,280 70,270" fill="#244D48" />
                  <polygon className="arch-plane" points="210,130 490,90 440,320 180,310" fill="#2B5751" opacity="0.92" />
                  <line className="arch-seam" x1="80" y1="180" x2="460" y2="180" stroke="#B8933F" strokeWidth="2" opacity="0.85" />
                  <line className="arch-seam" x1="270" y1="50" x2="270" y2="330" stroke="#B8933F" strokeWidth="2" opacity="0.85" />
                  <rect className="arch-seam" x="245" y="155" width="50" height="50" fill="none" stroke="#B8933F" strokeWidth="2.5" />
                </svg>
              )}

              {activeIdx === 2 && (
                /* Stage 03: Build: Venture Pod assembling capabilities around the venture */
                <svg className="stage-svg" viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Build stage architectural illustration">
                  <polygon className="arch-plane" points="50,60 250,50 240,200 40,190" fill="#244D48" />
                  <polygon className="arch-plane" points="280,50 490,60 480,190 270,200" fill="#2B5751" />
                  <polygon className="arch-plane" points="40,220 240,220 230,360 30,350" fill="#1A423D" />
                  <polygon className="arch-plane" points="270,220 480,220 470,360 260,360" fill="#102D2A" />
                  <polygon className="arch-plane" points="200,160 340,160 330,260 190,260" fill="#183A37" stroke="#B8933F" strokeWidth="2" />
                  <line className="arch-seam" x1="260" y1="30" x2="260" y2="370" stroke="#B8933F" strokeWidth="2.5" />
                  <line className="arch-seam" x1="30" y1="210" x2="490" y2="210" stroke="#B8933F" strokeWidth="2" />
                </svg>
              )}

              {activeIdx === 3 && (
                /* Stage 04: Scale: Independent company superstructure expanding */
                <svg className="stage-svg" viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Scale stage architectural illustration">
                  <polygon className="arch-plane" points="40,270 500,270 470,370 70,370" fill="#102D2A" />
                  <polygon className="arch-plane" points="70,170 430,140 400,280 60,280" fill="#1A423D" />
                  <polygon className="arch-plane" points="110,80 470,40 430,190 90,180" fill="#244D48" />
                  <polygon className="arch-plane" points="170,20 490,5 450,100 150,100" fill="#2B5751" />
                  <line className="arch-seam" x1="50" y1="330" x2="510" y2="40" stroke="#B8933F" strokeWidth="3" />
                  <line className="arch-seam" x1="40" y1="270" x2="500" y2="270" stroke="#B8933F" strokeWidth="1.5" />
                </svg>
              )}
            </div>

            <div className="stage-caption-bar">
              <span className="stage-caption-text">Stage {activeStage.num}</span>
              <span className="stage-caption-index">{activeStage.num} / 04</span>
            </div>
          </div>
        </div>

        {/* Explore Process Router Link */}
        <div className="lifecycle-link-row">
          <Link href="/how-it-works" className="lifecycle-link">
            <span>Explore our process</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
