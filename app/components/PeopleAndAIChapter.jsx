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
    desc: 'Entrepreneurs with domain conviction and insight. Founders continue to lead their ventures; we provide execution infrastructure.',
    image: '/images/governance-boardroom-session.jpg',
    alt: 'A founder working through the decision in front of her'
  },
  {
    id: 'builders',
    title: 'Builders Network',
    role: 'Build & Ship',
    desc: 'Specialist software engineers, designers, and operators deployed into active venture pods to ship production systems.',
    image: '/images/role-builders.jpg',
    alt: 'A builder working through a problem at a development workstation'
  },
  {
    id: 'architects',
    title: 'Venture Architects',
    role: 'Guide Institutional Design',
    desc: 'Senior practitioners who guide ventures through critical stage gates and scalable architecture.',
    image: '/images/lagos-strategy-final.jpg',
    alt: 'Practitioners working a venture through its next stage together'
  },
  {
    id: 'pods',
    title: 'Venture Pods',
    role: 'Deploy in Agile Pods',
    desc: 'Multidisciplinary squads formed around the work, flexing capabilities as evidence confirms customer demand.',
    image: '/images/role-pods.jpg',
    alt: 'A multidisciplinary pod working the problem together around one table'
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

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!photoRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const anim = gsap.fromTo(
      photoRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    );

    return () => anim.kill();
  }, [activeRoleIdx]);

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
          color: var(--gold-text, #7A5F1E);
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
          /* Wraps rather than scrolls. At 390px the four tabs need 516px in a
             358px rail, so Venture Architects was cut mid-word and Venture Pods
             was off screen entirely, with the scrollbar hidden below so nothing
             signalled there was more. Wrapping shows all four. */
          flex-wrap: wrap;
          gap: clamp(20px, 3.5vw, 44px);
          row-gap: 2px;
          border-bottom: 1px solid rgba(24, 58, 55, 0.14);
          margin-bottom: 24px;
          scrollbar-width: none;
        }

        .role-nav-rail::-webkit-scrollbar {
          display: none;
        }

        .role-nav-item {
          background: transparent;
          border: none;
          /* 10px of head room takes the tap target from 34px to 44px, the
             minimum comfortable touch size. The underline indicator is pinned
             to the bottom, so it does not move. */
          padding: 10px 0 14px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: clamp(13px, 1.1vw, 15px);
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(24, 58, 55, 0.70);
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
          color: var(--gold-text, #7A5F1E);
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

        /* Role panel: copy and its matching photograph, side by side */
        .role-panel {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(28px, 4vw, 60px);
          align-items: center;
          margin-bottom: clamp(36px, 4vw, 52px);
        }

        .role-copy {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .role-figure {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 2;
          overflow: hidden;
          background: #183A37;
          --gold-text: #C9A54E;
          border-radius: 4px;
          border: 1px solid rgba(24, 58, 55, 0.12);
        }

        .role-figure img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 860px) {
          .role-panel {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-bottom: 36px;
          }

          .role-figure {
            aspect-ratio: 16 / 10;
          }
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
          color: var(--gold-text, #7A5F1E);
        }

        .people-router-link:hover::after {
          transform: scaleX(1.08);
          background: #183A37;
          --gold-text: #C9A54E;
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

        {/* Role summary beside the photograph for that role */}
        <div className="role-panel">
          <div className="role-copy">
            <span className="active-role-title">{activeRole.role}</span>
            <p className="active-role-desc">{activeRole.desc}</p>
          </div>

          <div className="role-figure">
            <img
              ref={photoRef}
              key={activeRole.id}
              src={activeRole.image}
              alt={activeRole.alt}
            />
          </div>
        </div>

        <div className="people-router-row">
          <Link href="/builders" className="people-router-link">
            <span>Join the Builders Network</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
