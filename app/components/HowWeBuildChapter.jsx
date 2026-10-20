'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DISCIPLINES = [
  {
    id: 'engineering',
    num: '01',
    title: 'Product & Engineering',
    desc: 'Software development, cloud architecture, and systems engineering built to ship reliably in African markets.',
    photo: '/images/capability-engineering.jpg'
  },
  {
    id: 'strategy',
    num: '02',
    title: 'Strategy & Commercial Design',
    desc: 'Commercial design, unit economics, and defensibility built around real customer demand and distribution.',
    photo: '/images/capability-strategy.jpg'
  },
  {
    id: 'ai',
    num: '03',
    title: 'AI Systems & Automation',
    desc: 'Applied machine intelligence and workflow automation that increase execution speed while human judgment leads.',
    photo: '/images/capability-ai-systems.jpg'
  },
  {
    id: 'operations',
    num: '04',
    title: 'Operations & Governance',
    desc: 'Company formation, governance, banking setup, and compliance runbooks to build institutional durability.',
    photo: '/images/capability-governance.jpg'
  },
  {
    id: 'distribution',
    num: '05',
    title: 'Distribution & Traction',
    desc: 'Customer discovery, commercial partnerships, and distribution loops that prove real market traction.',
    photo: '/images/capability-distribution.jpg'
  }
];

export default function HowWeBuildChapter() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCap = DISCIPLINES[activeIdx];
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const photoRef = useRef(null);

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

      if (photoRef.current) {
        gsap.to(photoRef.current, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="how-we-build-section" aria-label="How We Build">
      <style>{`
        .how-we-build-section {
          background: #EDEBE6;
          color: #1C1C1C;
          padding: clamp(80px, 10vw, 140px) 0;
          border-top: 1px solid rgba(24, 58, 55, 0.08);
          border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          position: relative;
        }

        .how-we-build-container {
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

        .how-we-build-headline {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.4vw, 56px);
          line-height: 1.15;
          letter-spacing: -0.03em;
          font-weight: 700;
          color: #183A37;
          margin: 0 0 20px;
          max-width: 900px;
        }

        .how-we-build-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.25vw, 19.5px);
          line-height: 1.68;
          color: #3B3F46;
          max-width: 780px;
          margin: 0 0 clamp(44px, 5vw, 64px);
        }

        /* 2-Column Editorial Grid */
        .how-we-build-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: clamp(36px, 5vw, 72px);
          align-items: start;
        }

        @media (max-width: 960px) {
          .how-we-build-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        /* Editorial Index (Unboxed, Pure Typographic Rows) */
        .disciplines-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(24, 58, 55, 0.14);
        }

        .discipline-item {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(24, 58, 55, 0.14);
          padding: 22px 0;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          position: relative;
          transition: padding-left 250ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .discipline-item:hover {
          padding-left: 8px;
        }

        .discipline-item.is-active {
          padding-left: 14px;
        }

        .discipline-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 22px;
          bottom: 22px;
          width: 2px;
          background: #B8933F;
          transform: scaleY(0);
          transform-origin: center center;
          transition: transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .discipline-item.is-active::before {
          transform: scaleY(1);
        }

        .discipline-header {
          display: flex;
          align-items: baseline;
          gap: 16px;
        }

        .discipline-num {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--gold-text, #7A5F1E);
          letter-spacing: 0.06em;
        }

        .discipline-title {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(18px, 1.35vw, 21px);
          font-weight: 700;
          /* 0.74 alpha, not 0.6. At 0.6 this blended to #6d817d on the warm
             sunken ground, which is 3.46:1 and fails WCAG AA for text this
             size. 0.74 gives 5.04:1 and still reads muted next to the
             active item, which stays full strength at #183A37. */
          color: rgba(24, 58, 55, 0.74);
          margin: 0;
          line-height: 1.3;
          transition: color 200ms ease;
        }

        .discipline-item.is-active .discipline-title {
          color: #183A37;
        }

        .discipline-desc {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: #4A5052;
          margin: 4px 0 0 28px;
          display: none;
        }

        .discipline-item.is-active .discipline-desc {
          display: block;
        }

        /* Right: High-Quality Photographic Stage */
        .photo-stage {
          display: flex;
          flex-direction: column;
          gap: 16px;
          position: sticky;
          top: 100px;
        }

        .photo-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #183A37;
          --gold-text: #C9A54E;
          border-radius: 4px;
          border: 1px solid rgba(24, 58, 55, 0.1);
          box-shadow: 0 12px 36px rgba(24, 58, 55, 0.08);
        }

        @media (max-width: 960px) {
          .photo-stage {
            width: 100vw;
            position: relative;
            left: 50%;
            right: 50%;
            margin-left: -50vw;
            margin-right: -50vw;
            margin-top: 28px;
            top: auto;
          }

          .photo-wrapper {
            border-radius: 0;
            border-left: none;
            border-right: none;
            box-shadow: none;
            aspect-ratio: 16 / 10;
          }
        }

        .candid-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease;
        }

        /* Seamless Router Row */
        .how-router-row {
          margin-top: clamp(36px, 4.5vw, 56px);
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding-top: 18px;
        }

        .how-router-link {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #183A37;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          position: relative;
          padding-bottom: 4px;
          transition: color 250ms ease;
        }

        .how-router-link::after {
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

        .how-router-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        .how-router-link:hover::after {
          transform: scaleX(1.08);
          background: #183A37;
          --gold-text: #C9A54E;
        }

        .how-router-link .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .how-router-link:hover .cta-arrow {
          transform: translateX(4px);
        }

        .how-router-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }
      `}</style>

      <div className="how-we-build-container">
        <span className="section-tag">How We Build</span>

        <h2 ref={headlineRef} className="how-we-build-headline">
          Different capabilities. One shared direction.
        </h2>

        <p className="how-we-build-lead">
          We assemble capabilities around the venture. Different companies need different combinations of people, systems and expertise.
        </p>

        <div className="how-we-build-grid">
          {/* Left Column: Interactive Disciplines Index */}
          <div className="disciplines-list" role="tablist" aria-label="Capabilities">
            {DISCIPLINES.map((disc, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={disc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`discipline-item ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="discipline-header">
                    <span className="discipline-num">{disc.num}</span>
                    <h3 className="discipline-title">{disc.title}</h3>
                  </div>
                  <p className="discipline-desc">{disc.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Responsive Photographic Stage */}
          <div ref={photoRef} className="photo-stage">
            <div className="photo-wrapper">
              <img
                src={activeCap.photo}
                alt={activeCap.title}
                className="candid-image"
              />
            </div>
          </div>
        </div>

        <div className="how-router-row">
          <Link href="/how-it-works#entry-states" className="how-router-link">
            <span>Explore our methodology</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
