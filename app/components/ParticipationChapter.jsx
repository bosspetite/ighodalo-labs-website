'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ParticipationChapter() {
  const intakeMode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[intakeMode];
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);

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

  return (
    <section ref={sectionRef} className="participation-section" aria-label="Participate">
      <style>{`
        .participation-section {
          background: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: clamp(80px, 10vw, 140px) 0 clamp(64px, 8vw, 100px);
          position: relative;
        }

        .participation-container {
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

        .participation-headline {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.4vw, 56px);
          line-height: 1.15;
          letter-spacing: -0.03em;
          font-weight: 700;
          color: #F5F4F1;
          margin: 0 0 20px;
          max-width: 820px;
        }

        .participation-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.25vw, 19.5px);
          line-height: 1.68;
          color: rgba(245, 244, 241, 0.88);
          max-width: 760px;
          margin: 0 0 clamp(44px, 5vw, 64px);
        }

        /* 3 Doorways Grid (Unboxed Editorial Columns) */
        .doorways-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(28px, 4vw, 48px);
          align-items: stretch;
          padding-bottom: clamp(48px, 6vw, 72px);
        }

        @media (max-width: 960px) {
          .doorways-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        .doorway-pathway {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          padding: 28px 0 0;
          border-top: 2px solid rgba(245, 244, 241, 0.14);
          transition: border-top-color 300ms ease;
        }

        .doorway-pathway:hover {
          border-top-color: var(--gold-text, #7A5F1E);
        }

        .doorway-info {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .doorway-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .doorway-tag {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
        }

        .doorway-status-pill {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          padding: 3px 8px;
          border: 1px solid rgba(184, 147, 63, 0.35);
          border-radius: 2px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .doorway-status-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: var(--gold-text, #7A5F1E);
        }

        .doorway-heading {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(22px, 2vw, 28px);
          line-height: 1.25;
          font-weight: 700;
          color: #F5F4F1;
          margin: 0;
          transition: color 250ms ease;
        }

        .doorway-desc {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        .doorway-note {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(245, 244, 241, 0.62);
          margin: 0;
        }

        /* Buttons Hierarchy: Only Founder is Primary Gold Surface */
        .btn-gold-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 24px;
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
          transition: background-color 340ms cubic-bezier(0.16, 1, 0.3, 1),
                      color 340ms cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 340ms cubic-bezier(0.16, 1, 0.3, 1),
                      transform 340ms cubic-bezier(0.16, 1, 0.3, 1);
          min-height: 48px;
          box-sizing: border-box;
          width: 100%;
        }

        .btn-gold-primary .cta-arrow {
          display: inline-block;
          transition: transform 340ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-gold-primary:hover {
          background: #F5F4F1;
          color: #183A37;
          border-color: #F5F4F1;
        }

        .btn-gold-primary:hover .cta-arrow {
          transform: translateX(4px);
        }

        .btn-gold-primary:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 3px;
        }

        /* Unboxed Editorial Link for Builders & Institutions */
        .doorway-editorial-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F5F4F1;
          text-decoration: none;
          position: relative;
          padding-bottom: 6px;
          margin-top: auto;
          align-self: flex-start;
          transition: color 250ms ease;
        }

        .doorway-editorial-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 1px;
          background: rgba(245, 244, 241, 0.35);
          transform-origin: left center;
          transition: background-color 250ms ease, transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .doorway-editorial-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        .doorway-editorial-link:hover::after {
          background: #B8933F;
          transform: scaleX(1.06);
        }

        .doorway-editorial-link .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), color 250ms ease;
        }

        .doorway-editorial-link:hover .cta-arrow {
          transform: translateX(4px);
          color: var(--gold-text, #7A5F1E);
        }

        .doorway-editorial-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }
      `}</style>

      <div className="participation-container">
        <span className="section-tag">Participate</span>

        <h2 ref={headlineRef} className="participation-headline">
          Come build with us.
        </h2>

        <p className="participation-lead">
          Three clear pathways to participate in building high-conviction African enterprises.
        </p>

        {/* 3 Doorways */}
        <div className="doorways-grid">
          {/* Pathway 1: Founders (Primary Gold CTA) */}
          <div className="doorway-pathway">
            <div className="doorway-info">
              <div className="doorway-header-row">
                <span className="doorway-tag">01 / Founders</span>
              </div>
              <h3 className="doorway-heading">Bring your venture.</h3>
              <p className="doorway-desc">
                If you have deep domain conviction and an unaddressed market problem, register your interest now for our founding studio cohorts.
              </p>
            </div>

            <Link href="/apply/start?path=founder" className="btn-gold-primary">
              <span>{modeCopy?.founderCTA || 'Register as a founder'}</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Pathway 2: Builders (Unboxed Editorial Link) */}
          <div className="doorway-pathway">
            <div className="doorway-info">
              <span className="doorway-tag">02 / Builders</span>
              <h3 className="doorway-heading">Join the Builders Network.</h3>
              <p className="doorway-desc">
                Bring hands-on capability in engineering, product, design, AI, operations, finance, or sales. Contribute inside active Venture Pods, where meaningful contribution can earn you equity from a venture&apos;s builder equity pool, agreed in writing with that venture.
              </p>
              <p className="doorway-note">
                Joining is not employment and does not guarantee work.
              </p>
              <p className="doorway-note" style={{ marginTop: '4px' }}>
                <Link
                  href="/pods"
                  style={{
                    color: '#C9A54E',
                    textDecoration: 'none',
                    borderBottom: '1px solid rgba(201, 165, 78, 0.4)',
                    paddingBottom: '2px'
                  }}
                >
                  Looking for paid technical sprints? Explore Builder Pods →
                </Link>
              </p>
            </div>

            <Link href="/apply/start?path=builder" className="doorway-editorial-link">
              <span>Join the Builders Network</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Pathway 3: Institutions (Unboxed Editorial Link) */}
          <div className="doorway-pathway">
            <div className="doorway-info">
              <span className="doorway-tag">03 / Institutions</span>
              <h3 className="doorway-heading">Partner with Ighodalo Labs.</h3>
              <p className="doorway-desc">
                Banks, companies, foundations, and ecosystem partners can support the Studio through annual sponsorship. It strengthens our capacity to build companies.
              </p>
              <p className="doorway-note">
                It is not an equity investment and does not buy venture outcomes.
              </p>
            </div>

            <Link href="/contact?topic=partner" className="doorway-editorial-link">
              <span>Partner with us</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
