'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ActEconomicDignity() {
  const containerRef = useRef(null);
  const textLine1Ref = useRef(null);
  const textLine2Ref = useRef(null);
  const textLine3Ref = useRef(null);
  const photoPlateRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Staggered reveal of the three foundational propositions
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 65%',
        }
      });

      tl.fromTo(
        textLine1Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      )
      .fromTo(
        textLine2Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(
        textLine3Ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(
        photoPlateRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="dignity-experience">
      <style>{`
        .dignity-experience {
          position: relative;
          background: #102C2B;
          color: #F5F4F1;
          padding: 120px 0 140px;
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
          overflow: hidden;
        }

        /* Gold Thread Guide through Act V */
        .dignity-thread-line {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 2px;
          height: 80px;
          background: linear-gradient(180deg, #B8933F, rgba(184, 147, 63, 0.15));
        }

        .dignity-container {
          width: min(1280px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Institutional Purpose Label */
        .dignity-tag {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #B8933F;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 48px;
        }

        .dignity-tag::before {
          content: '';
          display: inline-block;
          width: 20px;
          height: 2px;
          background: #B8933F;
        }

        /* The Foundational Propositions */
        .dignity-credo-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-width: 1040px;
          margin-bottom: 64px;
        }

        .proclamation-line {
          font-family: var(--font-display, inherit);
          font-size: clamp(34px, 5.2vw, 76px);
          line-height: 1.05;
          letter-spacing: -0.04em;
          font-weight: 800;
          margin: 0;
        }

        .line-1 {
          color: #F5F4F1;
        }

        .line-2 {
          color: rgba(245, 244, 241, 0.7);
        }

        .line-3 {
          color: #B8933F;
        }

        /* Narrative Body & Photo Layout */
        .dignity-narrative-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .dignity-essay-copy {
          display: flex;
          flex-direction: column;
          gap: 20px;
          font-size: clamp(16px, 1.2vw, 19px);
          line-height: 1.7;
          color: rgba(245, 244, 241, 0.85);
        }

        .dignity-essay-copy strong {
          color: #F5F4F1;
          font-weight: 600;
        }

        .dignity-photo-box {
          position: relative;
          border: 1px solid rgba(184, 147, 63, 0.4);
          background: #0F2725;
          padding: 8px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
        }

        .dignity-photo-crop {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          overflow: hidden;
        }

        .dignity-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: grayscale(10%) contrast(108%);
        }

        .dignity-photo-caption {
          display: flex;
          justify-content: space-between;
          padding: 8px 6px 2px;
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.08em;
          color: rgba(245, 244, 241, 0.6);
          text-transform: uppercase;
        }

        .dignity-photo-badge {
          color: #B8933F;
          font-weight: 600;
        }

        @media (max-width: 960px) {
          .dignity-narrative-split {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>

      {/* Gold Thread Entering */}
      <div className="dignity-thread-line" aria-hidden="true" />

      <div className="dignity-container">
        <div className="dignity-tag">Institutional Purpose</div>

        {/* Credo Stack */}
        <div className="dignity-credo-stack">
          <p ref={textLine1Ref} className="proclamation-line line-1">
            Companies create opportunities.
          </p>
          <p ref={textLine2Ref} className="proclamation-line line-2">
            Opportunities create meaningful economic choice.
          </p>
          <p ref={textLine3Ref} className="proclamation-line line-3">
            People deserve the dignity of choice.
          </p>
        </div>

        {/* Narrative & Field Documentation */}
        <div className="dignity-narrative-split">
          <div className="dignity-essay-copy">
            <p>
              We do not build companies for speculative valuation cycles. We build because
              durable enterprises create employment, stabilize supply chains, and generate
              wealth that stays within the societies that produce it.
            </p>
            <p>
              When an enterprise succeeds in an African market, it does more than return
              capital to investors. It gives families agency, creates paths for skilled builders,
              and anchors sovereign economic self-determination.
            </p>
            <p>
              Value creators share in the value they help create. We encourage every venture to keep a builder equity pool, so the people who help build the company share in its enterprise value.
            </p>
            <p>
              <strong>That is the dignity we build for.</strong>
            </p>
          </div>

          <div ref={photoPlateRef} className="dignity-photo-box">
            <div className="dignity-photo-crop">
              <img
                src="/images/nigeria-carousel-03.jpg"
                alt="African commerce and community life representing the human foundation of economic dignity"
                className="dignity-photo-img"
              />
            </div>
            <div className="dignity-photo-caption">
              <span>Humanity &amp; Commerce</span>
              <span className="dignity-photo-badge">The Real Economy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
