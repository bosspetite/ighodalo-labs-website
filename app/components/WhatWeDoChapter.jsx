'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhatWeDoChapter() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="what-we-do-section" aria-label="What We Do">
      <style>{`
        .what-we-do-section {
          background: #F5F4F1;
          color: #1C1C1C;
          padding: clamp(80px, 10vw, 140px) 0;
          position: relative;
        }

        .what-we-do-container {
          width: min(1200px, calc(100% - clamp(32px, 6vw, 80px)));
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

        .what-we-do-statement {
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(34px, 4.6vw, 60px);
          line-height: 1.12;
          letter-spacing: -0.035em;
          font-weight: 700;
          color: #183A37;
          margin: 0 0 clamp(24px, 3.5vw, 36px);
          max-width: 980px;
        }

        .what-we-do-statement em {
          font-style: normal;
          color: var(--gold-text, #7A5F1E);
        }

        .what-we-do-content {
          display: flex;
          flex-direction: column;
          gap: 28px;
          max-width: 780px;
        }

        .what-we-do-lead {
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(17px, 1.35vw, 20.5px);
          line-height: 1.65;
          color: #3B3F46;
          margin: 0;
        }

        .what-we-do-lead strong {
          color: #183A37;
          font-weight: 600;
        }

        .explore-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #183A37;
          text-decoration: none;
          position: relative;
          padding-bottom: 4px;
          align-self: flex-start;
          transition: color 250ms ease;
        }

        .explore-link::after {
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

        .explore-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        .explore-link:hover::after {
          transform: scaleX(1.08);
          background: #183A37;
          --gold-text: #C9A54E;
        }

        .explore-link .cta-arrow {
          display: inline-block;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .explore-link:hover .cta-arrow {
          transform: translateX(4px);
        }

        .explore-link:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 4px;
        }
      `}</style>

      <div className="what-we-do-container">
        <span className="section-tag">What We Do</span>

        <h2 ref={statementRef} className="what-we-do-statement">
          We work with founders to build companies.
        </h2>

        <div ref={contentRef} className="what-we-do-content">
          <p className="what-we-do-lead">
            <strong>Ighodalo Labs is an AI-native, builders-first venture studio based in Ibadan, Nigeria.</strong>{' '}
            It works with founders to build and strengthen real companies, bringing builders, expertise, shared
            infrastructure and execution around whatever a particular company needs.
          </p>

          <Link href="/ventures" className="explore-link">
            <span>See the ventures</span>
            <span className="cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
