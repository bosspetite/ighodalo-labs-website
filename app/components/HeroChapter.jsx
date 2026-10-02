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
  const planeARef = useRef(null);
  const planeBRef = useRef(null);
  const planeCRef = useRef(null);
  const planeDRef = useRef(null);
  const seamRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Masked headline entrance
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('span');
        tl.fromTo(
          lines,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }
        );
      }

      // Illustration planes assemble smoothly
      const planes = [planeCRef.current, planeARef.current, planeBRef.current, planeDRef.current].filter(Boolean);
      if (planes.length) {
        tl.fromTo(
          planes,
          { opacity: 0, x: 45, rotate: -4 },
          {
            opacity: 1,
            x: 0,
            rotate: -9,
            duration: 1.1,
            stagger: 0.1,
            ease: 'power2.out'
          },
          '-=0.7'
        );
      }

      // Gold seam draws
      if (seamRef.current) {
        tl.fromTo(
          seamRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.8, ease: 'power2.inOut' },
          '-=0.5'
        );
      }

      // Supporting copy & CTA resolve
      if (narrativeRef.current) {
        tl.fromTo(
          narrativeRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.4'
        );
      }

      // ScrollTrigger: Hero planes shift and separate on scroll
      if (heroRef.current && planes.length) {
        gsap.to(planes, {
          y: -40,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4
          }
        });

        if (seamRef.current) {
          gsap.to(seamRef.current, {
            scaleY: 1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.4
            }
          });
        }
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
          color: #B8933F;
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

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 30px;
          background: #B8933F;
          color: #183A37;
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
          color: #B8933F;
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
          color: #B8933F;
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

        /* Right Column: Restored Pure Architectural Planes (Moderately Increased, Flat, No Fake Depth) */
        .hero-visual {
          position: relative;
          width: 100%;
          height: clamp(420px, 48vw, 600px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 960px) {
          .hero-visual {
            height: clamp(300px, 50vw, 420px);
          }
        }

        .hero-architecture-planes {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .plane {
          position: absolute;
          transform-origin: center center;
        }

        .plane-c {
          width: 78%;
          height: 56%;
          right: -4%;
          bottom: 2%;
          transform: rotate(-9deg);
          background: #102D2A;
          z-index: 1;
        }

        .plane-a {
          width: 82%;
          height: 58%;
          right: 6%;
          top: 4%;
          transform: rotate(-9deg);
          background: #244D48;
          z-index: 2;
        }

        .plane-b {
          width: 62%;
          height: 64%;
          right: 25%;
          top: 14%;
          transform: rotate(-9deg);
          background: #2B5751;
          z-index: 3;
        }

        .plane-d {
          width: 42%;
          height: 48%;
          left: 4%;
          bottom: 4%;
          transform: rotate(-9deg);
          background: #204743;
          z-index: 2;
        }

        .gold-seam {
          position: absolute;
          left: 49%;
          top: 14%;
          height: 64%;
          width: 2px;
          background: #B8933F;
          transform: rotate(-9deg);
          z-index: 4;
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
            An AI-native, builders-first venture studio. We work with founders and venture leads, assembling the builders, expertise and infrastructure each company needs.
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
        </div>

        {/* Right Column: Restored Pure Architectural Planes (Original 4-Plane Geometry, Flat) */}
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-architecture-planes">
            <div ref={planeCRef} className="plane plane-c" />
            <div ref={planeARef} className="plane plane-a" />
            <div ref={planeBRef} className="plane plane-b" />
            <div ref={planeDRef} className="plane plane-d" />
            <div ref={seamRef} className="plane gold-seam" />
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
