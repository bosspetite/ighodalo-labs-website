'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EconomicDignityChapter() {
  const sectionRef = useRef(null);
  const credoRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (credoRef.current) {
        const lines = credoRef.current.querySelectorAll('.credo-line');
        gsap.fromTo(
          lines,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: credoRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.05 },
          {
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: photoRef.current,
              start: 'top 90%',
              end: 'bottom 60%',
              scrub: 0.5
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="dignity-section" aria-label="Economic Dignity">
      <style>{`
        .dignity-section {
          background: #102C2B;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: clamp(80px, 9vw, 130px) 0;
          position: relative;
        }

        .dignity-container {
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
          margin-bottom: clamp(24px, 3.5vw, 36px);
          display: block;
        }

        /* Large Credo Stack */
        .credo-stack {
          display: flex;
          flex-direction: column;
          gap: clamp(8px, 1.2vw, 14px);
          max-width: 1060px;
          margin-bottom: clamp(48px, 6vw, 72px);
        }

        .credo-line {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.5vw, 60px);
          line-height: 1.1;
          letter-spacing: -0.035em;
          font-weight: 700;
          margin: 0;
        }

        .credo-white {
          color: #F5F4F1;
        }

        .credo-muted {
          color: rgba(245, 244, 241, 0.68);
        }

        .credo-gold {
          color: var(--gold-text, #7A5F1E);
          font-style: normal;
        }

        /* Asymmetric Editorial Composition */
        .dignity-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(36px, 5vw, 72px);
          align-items: center;
        }

        @media (max-width: 960px) {
          .dignity-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        .narrative-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .dignity-subhead {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(22px, 2.2vw, 30px);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #F5F4F1;
          margin: 0;
        }

        /*
          The Company Profile opens on a specific person before it makes the
          argument. Without her the dignity claim is abstract, which is how this
          section used to read. Her story is the deck's own, kept in its words.
        */
        .dignity-story {
          margin: 0 0 24px;
          padding: 2px 0 2px 20px;
          border-left: 2px solid #C9A54E;
        }

        .dignity-story p {
          margin: 0 0 10px;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16px, 1.25vw, 19px);
          line-height: 1.6;
          color: #F5F4F1;
        }

        .dignity-story p:last-child {
          margin-bottom: 0;
          color: rgba(245, 244, 241, 0.86);
        }

        .narrative-p {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16px, 1.2vw, 18.5px);
          line-height: 1.65;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
        }

        .dignity-router-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          text-decoration: none;
          position: relative;
          padding-bottom: 4px;
          align-self: flex-start;
          transition: color 250ms ease;
        }

        .dignity-router-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 2px;
          background: #B8933F;
          transform-origin: left center;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), background-color 250ms ease;
        }

        .dignity-router-link:hover {
          color: #F5F4F1;
        }

        .dignity-router-link:hover::after {
          transform: scaleX(1.08);
          background: #F5F4F1;
        }

        .dignity-router-link .router-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .dignity-router-link:hover .router-arrow {
          transform: translateX(4px);
        }

        .dignity-router-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }

        /* Prominent Real African Economy Photography */
        .photo-column {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .real-economy-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #102C2B;
          --gold-text: #C9A54E;
          border-radius: 4px;
          border: 1px solid rgba(184, 147, 63, 0.2);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.25);
        }

        @media (max-width: 768px) {
          .photo-column {
            width: 100vw;
            position: relative;
            left: 50%;
            right: 50%;
            margin-left: -50vw;
            margin-right: -50vw;
            margin-top: 16px;
          }

          .real-economy-frame {
            border-radius: 0;
            border-left: none;
            border-right: none;
            box-shadow: none;
          }
        }

        .real-economy-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      `}</style>

      <div className="dignity-container">
        <span className="section-tag">Institutional Purpose</span>

        {/* Foundational Credo Stack */}
        <div ref={credoRef} className="credo-stack">
          <p className="credo-line credo-white">
            Companies create opportunities.
          </p>
          <p className="credo-line credo-muted">
            Opportunities create meaningful economic choice.
          </p>
          <p className="credo-line credo-gold">
            People deserve the dignity of choice.
          </p>
        </div>

        {/* Narrative & Real African Production/Commerce Photography */}
        <div className="dignity-grid">
          <div className="narrative-stack">
            <div className="dignity-story">
              <p>
                In Ibadan, a young woman works at a restaurant seven days a week for 30,000 naira a month.
                She wants to leave. Leaving means losing the little income she has.
              </p>
              <p>
                Her deeper problem is that she believes she has nowhere else to go.
              </p>
            </div>

            <h3 className="dignity-subhead">
              Economic dignity means meaningful economic choice.
            </h3>

            <p className="narrative-p">
              Productive companies create places to work, build, and anchor long-term economic self-determination. That is the dignity we build for.
            </p>

            <Link href="/about" className="dignity-router-link">
              <span>Our origin and ethos</span>
              <span className="router-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="photo-column">
            <div className="real-economy-frame">
              <img
                ref={photoRef}
                src="/images/dignity-economic-choice.jpg"
                alt="A professional with the standing to choose her own next move"
                className="real-economy-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
