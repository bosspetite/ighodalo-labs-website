'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getIntakeMode, isPrelaunch, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

export default function ActHero() {
  const intakeMode = getIntakeMode();
  const isPre = isPrelaunch();
  const modeCopy = INTAKE_MODE_COPY[intakeMode];

  const sectionRef = useRef(null);
  const goldThreadRef = useRef(null);
  const metaRailRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const photoWrapperRef = useRef(null);
  const photoImgRef = useRef(null);
  const copyBlockRef = useRef(null);
  const transitionTrackRef = useRef(null);
  const institutionalSecRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Entrance Timeline: Assembly Choreography
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Step 01: Gold architectural line draws down
      if (goldThreadRef.current) {
        tl.fromTo(
          goldThreadRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.8, ease: 'power2.inOut' }
        );
      }

      // Step 02: Metadata coordinates resolve
      if (metaRailRef.current) {
        tl.fromTo(
          metaRailRef.current,
          { opacity: 0, y: -12 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        );
      }

      // Step 03: "WE BUILD" reveals through clipping
      if (line1Ref.current) {
        tl.fromTo(
          line1Ref.current,
          { clipPath: 'inset(100% 0 0 0)', y: 35, opacity: 0 },
          { clipPath: 'inset(0% 0 0 0)', y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
          '-=0.2'
        );
      }

      // Step 04: "COMPANIES." enters with complementary motion
      if (line2Ref.current) {
        tl.fromTo(
          line2Ref.current,
          { clipPath: 'inset(0 100% 0 0)', x: 25, opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', x: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
          '-=0.55'
        );
      }

      // Step 05: Documentary photo reveals through mask
      if (photoWrapperRef.current) {
        tl.fromTo(
          photoWrapperRef.current,
          { clipPath: 'inset(15% 15% 15% 15%)', opacity: 0, scale: 0.94 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' },
          '-=0.6'
        );
      }

      // Step 06: Supporting copy & CTAs resolve
      if (copyBlockRef.current) {
        tl.fromTo(
          copyBlockRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        );
      }

      // 2. Scroll-Driven Hero -> Next Content Transition
      if (photoImgRef.current && sectionRef.current) {
        gsap.to(photoImgRef.current, {
          yPercent: 14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Headline subtle parallax into transition
      if (line1Ref.current && line2Ref.current) {
        gsap.to([line1Ref.current, line2Ref.current], {
          yPercent: -18,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'center top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Guide line scrubs downward through transition seam
      if (transitionTrackRef.current) {
        gsap.fromTo(
          transitionTrackRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: transitionTrackRef.current,
              start: 'top 85%',
              end: 'bottom 40%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="hero-and-intro-flow">
      <style>{`
        /* ===================================================
           1. HERO VIEWPORT: ARCHITECTURAL ASYMMETRY
           =================================================== */
        .hero-viewport {
          position: relative;
          background: #183A37;
          color: #F5F4F1;
          padding: 32px 0 72px;
          min-height: clamp(720px, 94vh, 980px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* Architectural structural grid hints */
        .hero-viewport::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(245, 244, 241, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(245, 244, 241, 0.03) 1px, transparent 1px);
          background-size: clamp(80px, 12vw, 160px) clamp(80px, 12vw, 160px);
          pointer-events: none;
          z-index: 1;
        }

        .hero-shell {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        @media (max-width: 768px) {
          .hero-shell {
            width: calc(100% - 32px);
            gap: 24px;
          }
          .hero-viewport {
            padding: 24px 0 56px;
            min-height: auto;
          }
        }

        /* Fine Gold Architectural Thread Origin */
        .hero-gold-thread {
          position: absolute;
          left: 48px;
          top: -32px;
          width: 2px;
          height: 64px;
          background: linear-gradient(180deg, #B8933F 0%, rgba(184, 147, 63, 0.2) 100%);
          box-shadow: 0 0 10px rgba(184, 147, 63, 0.4);
          z-index: 4;
        }

        /* Meta Coordinates Bar */
        .hero-meta-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          padding: 10px 16px;
          background: rgba(16, 38, 36, 0.75);
          border: 1px solid rgba(184, 147, 63, 0.28);
          border-radius: 2px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.85);
          backdrop-filter: blur(8px);
        }

        .meta-coord-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .meta-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #B8933F;
          box-shadow: 0 0 8px #B8933F;
          animation: goldPulse 2.4s ease-in-out infinite;
        }

        @keyframes goldPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(0.85); }
        }

        .meta-intake-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 3px 8px;
          background: rgba(184, 147, 63, 0.14);
          border: 1px solid #B8933F;
          color: #F5F4F1;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
        }

        /* Main Asymmetric Grid: 2/3 Display Typography + 1/3 Interactive Photo */
        .hero-asymmetric-stage {
          display: grid;
          grid-template-columns: 1.28fr 0.72fr;
          gap: 48px;
          align-items: end;
          margin-top: 16px;
          position: relative;
        }

        @media (max-width: 1024px) {
          .hero-asymmetric-stage {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        /* Left Column: Massive Architectural Type & Supporting Layer */
        .hero-left-column {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .hero-title-architecture {
          display: flex;
          flex-direction: column;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-weight: 850;
          line-height: 0.88;
          letter-spacing: -0.045em;
          text-transform: uppercase;
        }

        .title-line-wrap {
          overflow: hidden;
          padding-bottom: 4px;
        }

        .title-line-1 {
          font-size: clamp(58px, 9.2vw, 134px);
          color: #F5F4F1;
          display: block;
        }

        .title-line-2 {
          font-size: clamp(58px, 9.2vw, 134px);
          color: #B8933F;
          display: inline-flex;
          align-items: baseline;
          gap: 8px;
        }

        .title-period {
          color: #F5F4F1;
        }

        .hero-narrative-block {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 580px;
        }

        .hero-lead-text {
          font-size: clamp(16px, 1.35vw, 19.5px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
          font-weight: 400;
        }

        .hero-lead-text strong {
          color: #F5F4F1;
          font-weight: 600;
        }

        /* Action Cluster: Primary CTA Subordinate to Massive Statement */
        .hero-actions-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .btn-primary-hero {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 30px;
          background: #B8933F;
          color: #121817;
          border: 1px solid #B8933F;
          border-radius: 3px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
        }

        .btn-primary-hero:hover {
          background: #CDAA5C;
          border-color: #CDAA5C;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(184, 147, 63, 0.32);
        }

        .btn-secondary-hero {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 24px;
          background: rgba(16, 38, 36, 0.6);
          color: #F5F4F1;
          border: 1px solid rgba(245, 244, 241, 0.3);
          border-radius: 3px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        }

        .btn-secondary-hero:hover {
          background: rgba(245, 244, 241, 0.1);
          border-color: #B8933F;
          color: #B8933F;
        }

        /* Right Column: Documentary Photography Interacting with Composition */
        .hero-photo-anchor {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .hero-photo-frame {
          position: relative;
          width: 100%;
          height: clamp(340px, 44vw, 480px);
          background: #112826;
          border: 1px solid rgba(184, 147, 63, 0.35);
          overflow: hidden;
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.35);
        }

        /* Warm White Inset Border Accent (Providing Sophistication) */
        .photo-inset-accent {
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(245, 244, 241, 0.25);
          pointer-events: none;
          z-index: 2;
        }

        .hero-photo-element {
          object-fit: cover;
          width: 100%;
          height: 100%;
          transition: transform 0.4s ease;
        }

        .photo-tag-overlay {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(16, 38, 36, 0.88);
          border: 1px solid rgba(184, 147, 63, 0.4);
          padding: 6px 12px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #F5F4F1;
          backdrop-filter: blur(8px);
          z-index: 3;
        }

        .hero-photo-caption {
          font-size: 12px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.65);
          margin: 0;
          max-width: 440px;
        }

        /* ===================================================
           2. THE TRANSITION: DESIGNED SEAM INTO NEXT CHAPTER
           =================================================== */
        .hero-transition-seam {
          position: relative;
          background: #183A37;
          height: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: visible;
          z-index: 5;
        }

        .transition-guide-line {
          width: 2px;
          height: 100%;
          background: linear-gradient(180deg, #B8933F 0%, #183A37 60%, #B8933F 100%);
          box-shadow: 0 0 8px rgba(184, 147, 63, 0.4);
        }

        .transition-marker-node {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #183A37;
          border: 1px solid #B8933F;
          padding: 4px 12px;
          border-radius: 2px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #B8933F;
          white-space: nowrap;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
        }

        /* ===================================================
           3. FIRST INSTITUTIONAL CONTENT MOMENT
           =================================================== */
        .institutional-moment-section {
          background-color: var(--warm, #F5F4F1);
          color: var(--black, #1C1C1C);
          padding: 100px 0 120px;
          position: relative;
          border-top: 1px solid rgba(184, 147, 63, 0.3);
          border-bottom: 1px solid var(--line, #E2E0DA);
        }

        .institutional-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 56px;
        }

        .institutional-header-row {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-width: 980px;
        }

        .institutional-kicker {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .institutional-main-statement {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(32px, 4vw, 54px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        /* Two-Column Editorial Tension: Text Depth vs Concrete Telemetry */
        .institutional-composition-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 64px;
          align-items: start;
        }

        @media (max-width: 960px) {
          .institutional-composition-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .institutional-narrative-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .institutional-body-p {
          font-size: clamp(16px, 1.25vw, 18px);
          line-height: 1.7;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .institutional-body-p strong {
          color: var(--forest, #183A37);
          font-weight: 600;
        }

        .institutional-action-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          text-decoration: none;
          margin-top: 8px;
          transition: color 0.18s ease, transform 0.15s ease;
        }

        .institutional-action-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(3px);
        }

        /* Right Editorial Spec & Texture Box */
        .institutional-telemetry-box {
          background: #FFFFFF;
          border-left: 3px solid #B8933F;
          border-radius: 0 4px 4px 0;
          box-shadow: 0 8px 32px rgba(24, 58, 55, 0.05);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .telemetry-photo-wrap {
          position: relative;
          width: 100%;
          height: 240px;
          background: #183A37;
        }

        .telemetry-photo-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        .telemetry-specs-list {
          padding: 24px 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .spec-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          padding-bottom: 12px;
        }

        .spec-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .spec-label {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
        }

        .spec-value {
          font-size: 14.5px;
          font-weight: 600;
          color: var(--forest, #183A37);
          line-height: 1.4;
        }
      `}</style>

      {/* 1. HERO VIEWPORT */}
      <section className="hero-viewport" aria-label="Ighodalo Labs Hero">
        <div ref={goldThreadRef} className="hero-gold-thread" aria-hidden="true" />

        <div className="hero-shell">
          {/* Technical Metadata Bar */}
          <div ref={metaRailRef} className="hero-meta-strip">
            <div className="meta-coord-item">
              <span className="meta-status-dot" aria-hidden="true" />
              <span>[01 // VENTURE STUDIO] · LAGOS &amp; NAIROBI</span>
            </div>
            <div className="meta-coord-item">
              <span className="meta-intake-badge">
                {isPre ? 'Venture intake opens January 2027' : 'Open for applications'}
              </span>
            </div>
          </div>

          {/* Asymmetric Core Stage */}
          <div className="hero-asymmetric-stage">
            {/* Left 2/3: Architectural Typography & Narrative */}
            <div className="hero-left-column">
              <div className="hero-title-architecture">
                <div className="title-line-wrap">
                  <span ref={line1Ref} className="title-line-1">
                    WE BUILD
                  </span>
                </div>
                <div className="title-line-wrap">
                  <span ref={line2Ref} className="title-line-2">
                    COMPANIES<span className="title-period">.</span>
                  </span>
                </div>
              </div>

              <div ref={copyBlockRef} className="hero-narrative-block">
                <p className="hero-lead-text">
                  An AI-native, builders-first venture studio and company-building infrastructure. We work with founders and venture leads, assembling the builders, expertise and infrastructure each company needs.
                </p>

                <div className="hero-actions-row">
                  <Link href="/apply/start?path=founder" className="btn-primary-hero">
                    {modeCopy.founderCTA} <span aria-hidden="true">↗</span>
                  </Link>
                  <Link href="/apply/start?path=builder" className="btn-secondary-hero">
                    Join Builders Network <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right 1/3: Documentary Photography Interacting with Composition */}
            <div className="hero-photo-anchor">
              <div ref={photoWrapperRef} className="hero-photo-frame">
                <div className="photo-inset-accent" aria-hidden="true" />
                <Image
                  ref={photoImgRef}
                  src="/images/lagos-strategy-final.jpg"
                  alt="African business operators and founders in a collaborative venture strategy session"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="hero-photo-element"
                />
                <div className="photo-tag-overlay">
                  Studio Pod // Lagos Session
                </div>
              </div>
              <p className="hero-photo-caption">
                Photography illustrates African business operators and builders working collaboratively; not an endorsement or depiction of specific studio ventures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE TRANSITION SEAM */}
      <div className="hero-transition-seam" aria-hidden="true">
        <div ref={transitionTrackRef} className="transition-guide-line" />
        <div className="transition-marker-node">
          01 // ORIGIN → 02 // THE STUDIO
        </div>
      </div>

      {/* 3. FIRST INSTITUTIONAL CONTENT MOMENT */}
      <section
        ref={institutionalSecRef}
        id="first-moment"
        className="institutional-moment-section"
        aria-label="The Studio Introduction"
      >
        <div className="institutional-shell">
          <div className="institutional-header-row">
            <p className="institutional-kicker">02 // The Studio</p>
            <h2 className="institutional-main-statement">
              We work with founders and venture leads to build companies. We do not replace them.
            </h2>
          </div>

          <div className="institutional-composition-grid">
            {/* Left Column: Pure Canonical Language */}
            <div className="institutional-narrative-col">
              <p className="institutional-body-p">
                <strong>Ighodalo Labs is an AI-native, builders-first venture studio and company-building infrastructure.</strong> It makes credible venture experimentation and company creation more accessible, affordable, repeatable, and scalable across Africa.
              </p>
              <p className="institutional-body-p">
                Capital buys evidence. The Studio works alongside you with multidisciplinary Venture Pods, shared infrastructure, and hands-on execution shaped around what your venture needs at this exact stage.
              </p>
              <div>
                <Link href="/how-it-works" className="institutional-action-link">
                  How the Studio works <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Architectural Telemetry & Documentary Detail */}
            <aside className="institutional-telemetry-box" aria-label="Studio Parameters">
              <div className="telemetry-photo-wrap">
                <Image
                  src="/images/lagos-builders.jpg"
                  alt="Venture Pod operators collaborating on systems execution in Lagos"
                  fill
                  sizes="(max-width: 960px) 100vw, 440px"
                  className="telemetry-photo-img"
                />
              </div>
              <div className="telemetry-specs-list">
                <div className="spec-row">
                  <span className="spec-label">Operating Model</span>
                  <span className="spec-value">Multidisciplinary Venture Pods</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Venture Lifecycle</span>
                  <span className="spec-value">Prospect → Explore → Build → Scale</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Governance Seam</span>
                  <span className="spec-value">90-Day Evidence Reviews</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Current Status</span>
                  <span className="spec-value">
                    {isPre ? 'Venture intake opens January 2027' : 'Open for applications'}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
