'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROLES = [
  {
    id: 'founders',
    title: 'Founders',
    role: 'Lead the Venture',
    desc: 'Entrepreneurs with domain conviction and insight. Founders continue to lead their ventures; we provide execution infrastructure.'
  },
  {
    id: 'builders',
    title: 'Builders Network',
    role: 'Build & Ship',
    desc: 'Specialist software engineers, designers, and operators deployed into active venture pods to ship production systems.'
  },
  {
    id: 'architects',
    title: 'Venture Architects',
    role: 'Guide Institutional Design',
    desc: 'Senior practitioners who guide ventures through critical stage gates and scalable architecture.'
  },
  {
    id: 'pods',
    title: 'Venture Pods',
    role: 'Deploy in Agile Pods',
    desc: 'Multidisciplinary squads formed around the work, flexing capabilities as evidence confirms customer demand.'
  }
];

export default function PeopleAndAIChapter() {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const activeRole = ROLES[activeRoleIdx];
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
    <section ref={sectionRef} className="people-section" aria-label="People and Infrastructure">
      <style>{`
        .people-section {
          background: #F5F4F1;
          color: #1C1C1C;
          padding: clamp(80px, 10vw, 130px) 0;
          position: relative;
        }

        .people-container {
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

        .people-headline {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(34px, 4.6vw, 58px);
          line-height: 1.12;
          letter-spacing: -0.035em;
          font-weight: 700;
          color: #183A37;
          margin: 0 0 18px;
          max-width: 860px;
        }

        .people-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.25vw, 19.5px);
          line-height: 1.65;
          color: #3B3F46;
          max-width: 740px;
          margin: 0 0 clamp(36px, 4vw, 52px);
        }

        /* Editorial Role Navigation Rail (Unboxed, Pure Typography + Traveling Indicator) */
        .role-nav-rail {
          display: flex;
          gap: clamp(20px, 3.5vw, 44px);
          border-bottom: 1px solid rgba(24, 58, 55, 0.14);
          margin-bottom: 24px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .role-nav-rail::-webkit-scrollbar {
          display: none;
        }

        .role-nav-item {
          background: transparent;
          border: none;
          padding: 0 0 14px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: clamp(13px, 1.1vw, 15px);
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(24, 58, 55, 0.55);
          cursor: pointer;
          position: relative;
          white-space: nowrap;
          transition: color 250ms ease;
        }

        .role-nav-item:hover {
          color: #183A37;
        }

        .role-nav-item.is-active {
          color: #183A37;
          font-weight: 700;
        }

        .role-nav-item::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -1px;
          width: 100%;
          height: 2px;
          background: #B8933F;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .role-nav-item.is-active::after {
          transform: scaleX(1);
        }

        /* Unboxed Active Role Typography */
        .active-role-editorial {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: clamp(36px, 4vw, 52px);
          max-width: 820px;
        }

        .active-role-title {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #B8933F;
          margin: 0;
        }

        .active-role-desc {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(17px, 1.3vw, 20px);
          line-height: 1.55;
          color: #183A37;
          font-weight: 500;
          margin: 0;
        }

        /* Large Collaborative Photograph Presentation */
        .workspace-stage {
          position: relative;
          width: 100%;
          margin-bottom: clamp(36px, 4vw, 52px);
          overflow: hidden;
        }

        .photo-spread {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #183A37;
          border-radius: 4px;
          border: 1px solid rgba(24, 58, 55, 0.1);
          box-shadow: 0 12px 36px rgba(24, 58, 55, 0.08);
        }

        @media (max-width: 768px) {
          .workspace-stage {
            width: 100vw;
            position: relative;
            left: 50%;
            right: 50%;
            margin-left: -50vw;
            margin-right: -50vw;
            margin-bottom: 32px;
          }

          .photo-spread {
            border-radius: 0;
            border-left: none;
            border-right: none;
            aspect-ratio: 16 / 10;
            box-shadow: none;
          }
        }

        .photo-spread img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Concise Dual Signals: AI Leverage + Builder Equity */
        .dual-signals-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 48px);
          padding-top: 32px;
          border-top: 1px solid rgba(24, 58, 55, 0.14);
        }

        @media (max-width: 860px) {
          .dual-signals-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        .signal-block {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .signal-tag {
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #B8933F;
        }

        .signal-statement {
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #183A37;
          margin: 0;
          line-height: 1.35;
        }

        .signal-body {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: #4A5052;
          margin: 0;
        }

        .people-router-row {
          margin-top: 32px;
        }

        .people-router-link {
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

        .people-router-link::after {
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

        .people-router-link:hover {
          color: #B8933F;
        }

        .people-router-link:hover::after {
          transform: scaleX(1.08);
          background: #183A37;
        }

        .people-router-link .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .people-router-link:hover .cta-arrow {
          transform: translateX(4px);
        }

        .people-router-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }
      `}</style>

      <div className="people-container">
        <span className="section-tag">People &amp; Leverage</span>

        <h2 ref={headlineRef} className="people-headline">
          Companies are built by people.
        </h2>

        <p className="people-lead">
          Enduring enterprises need people who stay close to the work, test assumptions, and take responsibility for what happens next.
        </p>

        {/* Editorial Role Navigation Rail */}
        <div className="role-nav-rail" role="tablist" aria-label="People in the Studio">
          {ROLES.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={idx === activeRoleIdx}
              className={`role-nav-item ${idx === activeRoleIdx ? 'is-active' : ''}`}
              onClick={() => setActiveRoleIdx(idx)}
            >
              {r.title}
            </button>
          ))}
        </div>

        {/* Dynamic Role Summary (Unboxed) */}
        <div className="active-role-editorial">
          <span className="active-role-title">{activeRole.role}</span>
          <p className="active-role-desc">{activeRole.desc}</p>
        </div>

        {/* Singular World-Class Collaborative Workspace Photograph */}
        <div className="workspace-stage">
          <div className="photo-spread">
            <img
              ref={photoRef}
              src="/images/studio-whiteboard-strategy.jpg"
              alt="Venture studio co-build session"
            />
          </div>
        </div>

        {/* Concise Dual Signals: AI Leverage + Builder Equity */}
        <div className="dual-signals-grid">
          <div className="signal-block">
            <span className="signal-tag">The AI Operating Layer</span>
            <h3 className="signal-statement">Human judgment leads. AI accelerates the work.</h3>
            <p className="signal-body">
              Studio ventures leverage machine intelligence to automate workflows and multiply builder output without replacing human agency.
            </p>
          </div>

          <div className="signal-block">
            <span className="signal-tag">Builder Equity Credo</span>
            <h3 className="signal-statement">&ldquo;Value creators share in the value they help create.&rdquo;</h3>
            <p className="signal-body">
              Dedicated builder equity pools align creators with enterprise value. Builders who make a meaningful contribution can earn equity.
            </p>
          </div>
        </div>

        <div className="people-router-row">
          <Link href="/how-it-works" className="people-router-link">
            <span>Meet the studio model</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
