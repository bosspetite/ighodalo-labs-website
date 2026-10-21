'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroChapter() {
  const intakeMode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[intakeMode];

  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const narrativeRef = useRef(null);
  const actionsRef = useRef(null);
  const indexRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    /*
      These entrances animate transform only, deliberately. They used to start
      from opacity 0, which hid text the server had already painted: measured
      on the live site, the headline was visible at 66ms, blanked at 554ms when
      GSAP ran, then faded back. That flicker is visible on a slow connection
      and it pushed Largest Contentful Paint to 4.2s, because the hero lead is
      the biggest text block on a phone. Sliding without fading keeps the same
      sense of movement and lets the text paint once and stay.
    */
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Masked headline entrance
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('span');
        tl.fromTo(
          lines,
          { y: 36 },
          { y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }
        );
      }

      // Constituency index resolves row by row
      const indexRows = indexRef.current
        ? indexRef.current.querySelectorAll('.hero-index-row')
        : [];
      if (indexRows.length) {
        tl.fromTo(
          indexRows,
          { y: 18 },
          { y: 0, duration: 0.68, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' },
          '-=0.6'
        );
      }

      // Gold marker settles last
      const indexDot = indexRef.current ? indexRef.current.querySelector('.hero-index-dot') : null;
      if (indexDot) {
        tl.fromTo(
          indexDot,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' },
          '-=0.25'
        );
      }

      // Supporting copy & CTA resolve
      if (narrativeRef.current) {
        tl.fromTo(
          narrativeRef.current,
          { y: 16 },
          { y: 0, duration: 0.6 },
          '-=0.4'
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { y: 14 },
          { y: 0, duration: 0.5 },
          '-=0.4'
        );
      }

      // ScrollTrigger: index drifts gently as the hero leaves
      if (heroRef.current && indexRef.current) {
        gsap.to(indexRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4
          }
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section" aria-label="Ighodalo Labs Hero">
      <style>{`
        .hero-section {
          position: relative;
          background: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          min-height: calc(100svh - 80px);
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: clamp(64px, 8vh, 120px) 0;
          box-sizing: border-box;
        }

        .hero-container {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(40px, 5vw, 72px);
          align-items: center;
        }

        @media (max-width: 960px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .hero-section {
            min-height: auto;
            padding: clamp(60px, 10vh, 100px) 0 80px;
          }
        }

        /* Left Column: Natural Web Typography */
        .hero-content {
          display: flex;
          flex-direction: column;
          gap: clamp(20px, 3vw, 32px);
          max-width: 680px;
          z-index: 3;
        }

        .hero-eyebrow {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: clamp(12px, 1.1vw, 13.5px);
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin: 0;
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }

        .eyebrow-beacon {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #B8933F;
          box-shadow: 0 0 8px rgba(184, 147, 63, 0.7);
          display: inline-block;
          flex-shrink: 0;
        }

        .hero-title {
          margin: 0;
          padding: 0;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(52px, 8.2vw, 112px);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.04em;
          text-transform: uppercase;
          color: #F5F4F1;
        }

        .hero-title span {
          display: block;
        }

        .hero-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(17px, 1.35vw, 20px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
          max-width: 600px;
        }

        .hero-cta-cluster {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }

        .hero-intake-status {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin: 22px 0 0;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold-text, #C9A54E);
        }

        .hero-intake-status::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #B8933F;
          box-shadow: 0 0 8px rgba(184, 147, 63, 0.7);
          flex-shrink: 0;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 30px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          border-radius: 2px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
          min-height: 48px;
          box-sizing: border-box;
        }

        .hero-btn-primary .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-btn-primary:hover {
          background: #102D2A;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          border-color: #102D2A;
        }

        .hero-btn-primary:hover .cta-arrow {
          transform: translateX(3px);
        }

        .hero-btn-primary:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 3px;
        }

        .hero-link-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 0;
          background: transparent;
          border: none;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F5F4F1;
          text-decoration: none;
          position: relative;
          transition: color 250ms ease;
        }

        .hero-link-secondary::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 2px;
          width: 100%;
          height: 1px;
          background: rgba(245, 244, 241, 0.4);
          transform-origin: left center;
          transition: background-color 250ms ease, transform 250ms ease;
        }

        .hero-link-secondary:hover {
          color: var(--gold-text, #7A5F1E);
        }

        .hero-link-secondary:hover::after {
          background: #B8933F;
          transform: scaleX(1.05);
        }

        .hero-link-secondary .cta-arrow {
          display: inline-block;
          transition: transform 250ms ease, color 250ms ease;
        }

        .hero-link-secondary:hover .cta-arrow {
          transform: translate(3px, -3px);
          color: var(--gold-text, #7A5F1E);
        }

        .hero-link-secondary:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }

        .hero-boundary-bridge {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 28px;
          pointer-events: none;
          overflow: hidden;
          z-index: 5;
        }

        .hero-boundary-bridge svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* Right Column: who the studio brings together — Company Profile, slide 1 */
        .hero-visual {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }

        .hero-index {
          width: 100%;
          max-width: 420px;
        }

        .hero-index-row {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: clamp(15px, 1.8vw, 21px) 8px clamp(15px, 1.8vw, 21px) 26px;
          border-top: 1px solid rgba(245, 244, 241, 0.16);
          transition: border-top-color 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Gold rule wipes across the row on hover */
        .hero-index-row::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 0;
          width: 100%;
          height: 1px;
          background: #B8933F;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-index-row:hover::before,
        .hero-index-row:focus-within::before {
          transform: scaleX(1);
        }

        .hero-index-inner {
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-index-row:hover .hero-index-inner,
        .hero-index-row:focus-within .hero-index-inner {
          transform: translateX(10px);
        }

        .hero-index-row:hover .hero-index-name {
          color: var(--gold-text, #7A5F1E);
        }

        .hero-index-row:hover .hero-index-desc {
          color: rgba(245, 244, 241, 0.82);
        }

        .hero-index-row:last-of-type {
          border-bottom: 1px solid rgba(245, 244, 241, 0.16);
        }

        .hero-index-name {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(19px, 1.7vw, 23px);
          font-weight: 500;
          letter-spacing: -0.01em;
          line-height: 1.2;
          color: #F5F4F1;
          transition: color 260ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-index-desc {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(13px, 1.05vw, 14.5px);
          line-height: 1.45;
          color: rgba(245, 244, 241, 0.74);
          transition: color 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Node sitting on the rule, one per row */
        .hero-index-dot {
          position: absolute;
          left: 0;
          top: calc(clamp(15px, 1.8vw, 21px) + 7px);
          width: 9px;
          height: 9px;
          border-radius: 50%;
          box-sizing: border-box;
          background: transparent;
          border: 1.5px solid rgba(245, 244, 241, 0.45);
          transition: border-color 320ms cubic-bezier(0.16, 1, 0.3, 1),
                      background-color 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-index-row:hover .hero-index-dot {
          border-color: var(--gold-text, #7A5F1E);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-index-dot {
            animation: none;
          }

          .hero-index-row::before,
          .hero-index-inner,
          .hero-index-dot {
            transition: none;
          }
        }


        @media (max-width: 960px) {
          .hero-visual {
            justify-content: flex-start;
          }

          .hero-index {
            max-width: 100%;
          }
        }

      `}</style>

      <div className="hero-container">
        {/* Left Column: Headline, Narrative & CTAs */}
        <div className="hero-content">
          <h1 ref={headlineRef} className="hero-title">
            <span>WE BUILD</span>
            <span>COMPANIES.</span>
          </h1>

          <p ref={narrativeRef} className="hero-lead">
            An AI-native, builders-first venture studio. We work with founders, assembling the builders, expertise and infrastructure each company needs.
          </p>

          <div ref={actionsRef} className="hero-cta-cluster">
            <Link href="/apply/start?path=founder" className="hero-btn-primary">
              <span>{modeCopy.founderCTA}</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </Link>

            <Link href="/how-it-works" className="hero-link-secondary">
              <span>See how it works</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>

          <p className="hero-intake-status">{modeCopy.heroEyebrow}</p>
        </div>

        {/* Right Column: the four constituencies — Company Profile, slide 1 */}
        <div className="hero-visual">
          <div ref={indexRef} className="hero-index">
            <div className="hero-index-row">
              <span className="hero-index-dot" aria-hidden="true" />
              <span className="hero-index-inner">
                <span className="hero-index-name">Founders</span>
                <span className="hero-index-desc">Insight, conviction and accountability</span>
              </span>
            </div>
            <div className="hero-index-row">
              <span className="hero-index-dot" aria-hidden="true" />
              <span className="hero-index-inner">
                <span className="hero-index-name">Builders</span>
                <span className="hero-index-desc">Hands-on execution</span>
              </span>
            </div>
            <div className="hero-index-row">
              <span className="hero-index-dot" aria-hidden="true" />
              <span className="hero-index-inner">
                <span className="hero-index-name">Partners</span>
                <span className="hero-index-desc">Funding, expertise and markets</span>
              </span>
            </div>
            <div className="hero-index-row">
              <span className="hero-index-dot" aria-hidden="true" />
              <span className="hero-index-inner">
                <span className="hero-index-name">Companies</span>
                <span className="hero-index-desc">Real businesses, winning their own clients</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Boundary Bridge into What We Do */}
      <div className="hero-boundary-bridge" aria-hidden="true">
        <svg viewBox="0 0 1440 28" fill="none" preserveAspectRatio="none">
          <polygon points="0,0 1440,0 1440,28 0,6" fill="#183A37" />
          <line x1="0" y1="6" x2="1440" y2="28" stroke="#B8933F" strokeWidth="1" strokeOpacity="0.6" />
        </svg>
      </div>
    </section>
  );
}
