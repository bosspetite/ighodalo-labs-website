'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const states = [
  {
    id: 'idea',
    label: 'Idea',
    title: 'Idea',
    summary: 'You have domain conviction, insight, or an unsolved market problem.',
    image: '/images/nigeria-carousel-01.jpg',
    alt: 'Founder working on initial domain concept in a Lagos workspace'
  },
  {
    id: 'opportunity',
    label: 'Opportunity',
    title: 'Opportunity',
    summary: 'You have identified an addressable commercial opening with validated demand.',
    image: '/images/lagos-strategy.jpg',
    alt: 'Operators evaluating commercial market opportunity in Lagos'
  },
  {
    id: 'prototype',
    label: 'Prototype',
    title: 'Prototype',
    summary: 'You have built an initial model testing core mechanics and feasibility.',
    image: '/images/next-company-technology.jpg',
    alt: 'Software engineer testing prototype technical architecture'
  },
  {
    id: 'product',
    label: 'Product',
    title: 'Product',
    summary: 'Live software operating in real user workflows with recurring adoption.',
    image: '/images/lagos-builders.jpg',
    alt: 'Multidisciplinary builder team collaborating around active product release'
  },
  {
    id: 'early-venture',
    label: 'Early venture',
    title: 'Early venture',
    summary: 'You have operational signals, active users, and customer feedback.',
    image: '/images/build-ship-scale-lagos.jpg',
    alt: 'Colleagues analyzing customer feedback and live product signals'
  },
  {
    id: 'existing-business',
    label: 'Existing business',
    title: 'Existing business',
    summary: 'Commercial operations ready to build modern digital products and channels.',
    image: '/images/nigeria-carousel-02.jpg',
    alt: 'Business leaders reviewing operational performance in Lagos'
  },
  {
    id: 'operating-company',
    label: 'Operating company',
    title: 'Operating company',
    summary: 'Established teams seeking technical leverage, governance, and scale.',
    image: '/images/lagos-team.jpg',
    alt: 'Leadership team coordinating systems and operational runbooks'
  },
  {
    id: 'other',
    label: 'Other',
    title: 'Other',
    summary: 'Unique venture trajectories, commercial spinouts, or unclassified situations.',
    image: '/images/nigeria-carousel-05.jpg',
    alt: 'Three professionals collaborating around strategy in an urban workspace'
  }
];

export default function VentureStateShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const railRef = useRef(null);
  const touchStartX = useRef(null);
  const activeState = states[activeIndex];

  const scrollActiveIntoView = useCallback((index) => {
    const rail = railRef.current;
    if (!rail) return;
    const buttons = rail.querySelectorAll('.vss-tab');
    const target = buttons[index];
    if (target) {
      const railRect = rail.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const scrollOffset = (targetRect.left - railRect.left) - (rail.clientWidth / 2) + (targetRect.width / 2);
      rail.scrollBy({
        left: scrollOffset,
        behavior: 'smooth'
      });
    }
  }, []);

  const goToState = useCallback((index) => {
    const nextIndex = (index + states.length) % states.length;
    setActiveIndex(nextIndex);
    scrollActiveIntoView(nextIndex);
  }, [scrollActiveIntoView]);

  const nextState = useCallback(() => goToState(activeIndex + 1), [activeIndex, goToState]);
  const prevState = useCallback(() => goToState(activeIndex - 1), [activeIndex, goToState]);

  // 7-second subtle automatic progression, paused on hover/focus/interaction
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % states.length;
        scrollActiveIntoView(next);
        return next;
      });
    }, 7000);

    return () => clearInterval(interval);
  }, [isPaused, scrollActiveIntoView]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextState();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevState();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff < 0) nextState();
      else prevState();
    }
    touchStartX.current = null;
  };

  return (
    <section 
      className="vss-section"
      aria-label="Where is your venture today"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      tabIndex={0}
    >
      <style>{`
        .vss-section {
          background-color: var(--warm, #F5F4F1);
          color: var(--black, #1C1C1C);
          padding: 0 0 130px;
          position: relative;
          outline: none;
        }

        /* Hero to Section Moving Typography Seam */
        .vss-motion-seam {
          overflow: hidden;
          white-space: nowrap;
          border-top: 1px solid var(--line, #E2E0DA);
          border-bottom: 1px solid var(--line, #E2E0DA);
          padding: 18px 0;
          background: #EFECE6;
        }

        .vss-motion-track {
          display: inline-flex;
          gap: 48px;
          animation: vss-glide 55s linear infinite;
          will-change: transform;
        }

        @keyframes vss-glide {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .vss-motion-track {
            animation: none;
          }
        }

        .vss-motion-item {
          font: 600 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          opacity: 0.75;
          display: inline-flex;
          align-items: center;
          gap: 48px;
        }

        .vss-motion-separator {
          color: var(--gold, #B8933F);
          font-size: 14px;
        }

        /* Section Shell */
        .vss-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 100px 24px 0;
          box-sizing: border-box;
        }

        @media (max-width: 768px) {
          .vss-shell {
            padding: 64px 20px 0;
          }
        }

        .vss-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          gap: 32px;
        }

        @media (max-width: 768px) {
          .vss-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 24px;
          }
        }

        .vss-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 12px;
        }

        .vss-title {
          font: 700 clamp(32px, 4vw, 48px)/1.1 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .vss-header-action {
          font: 600 14px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          transition: transform 0.2s ease, color 0.2s ease;
          flex-shrink: 0;
        }

        .vss-header-action:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        /* State Selector Rail — Clean Editorial Slider (No 01-08 numbers) */
        .vss-rail-container {
          position: relative;
          margin-bottom: 48px;
          border-bottom: 1px solid var(--line, #E2E0DA);
          width: 100%;
          overflow: hidden;
        }

        .vss-rail {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 0 0 2px;
        }

        .vss-rail::-webkit-scrollbar {
          display: none;
        }

        .vss-tab {
          background: none;
          border: none;
          cursor: pointer;
          padding: 16px 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          position: relative;
          color: var(--graphite, #3B3F46);
          font: 500 15px/1.2 'Space Grotesk', sans-serif;
          transition: color 0.2s ease, opacity 0.2s ease;
          scroll-snap-align: center;
          flex-shrink: 0;
          opacity: 0.65;
          min-height: 44px;
        }

        .vss-tab:hover {
          color: var(--forest, #183A37);
          opacity: 1;
        }

        .vss-tab.active {
          color: var(--forest, #183A37);
          font-weight: 700;
          opacity: 1;
        }

        .vss-tab-active-line {
          position: absolute;
          bottom: 0;
          left: 14px;
          right: 14px;
          height: 2.5px;
          background: var(--gold, #B8933F);
          display: none;
        }

        .vss-tab.active .vss-tab-active-line {
          display: block;
        }

        /* Mobile specific text carousel treatment */
        @media (max-width: 768px) {
          .vss-rail-container {
            margin: 0 -20px 28px;
            padding: 0 20px;
            width: calc(100% + 40px);
            box-sizing: border-box;
          }

          .vss-rail {
            gap: 10px;
            padding: 4px 4px 14px;
          }

          .vss-tab {
            padding: 10px 16px;
            font-size: 14px;
            min-height: 44px;
          }

          .vss-tab.active {
            font-size: 14.5px;
          }
        }

        /* High Alpha Editorial Composition (60% Image / 40% Content) */
        .vss-composition {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 56px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .vss-composition {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        /* Dominant Image Stage */
        .vss-media-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          max-height: 480px;
          background: var(--forest, #183A37);
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.06);
        }

        @media (max-width: 900px) {
          .vss-media-stage {
            aspect-ratio: 16 / 10;
            height: auto;
            max-height: 300px;
          }
        }

        .vss-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
          transition: opacity 0.5s ease;
          animation: vss-fade-in 0.55s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes vss-fade-in {
          from {
            opacity: 0.6;
            transform: scale(1.02);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Content Panel (No 01/08 counter, clean editorial typography) */
        .vss-content-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 8px 0;
        }

        .vss-state-name {
          font: 700 clamp(32px, 3.6vw, 44px)/1.12 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 0 0 16px;
        }

        .vss-state-desc {
          font-size: clamp(16px, 1.8vw, 18px);
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0 0 36px;
          max-width: 440px;
        }

        @media (max-width: 768px) {
          .vss-state-name {
            font-size: clamp(26px, 6vw, 32px);
            margin: 0 0 12px;
          }
          .vss-state-desc {
            font-size: 15px;
            line-height: 1.55;
            margin: 0 0 24px;
          }
        }

        .vss-action-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .vss-cta-link {
          font: 600 14.5px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding-bottom: 4px;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .vss-cta-link:hover {
          color: var(--gold, #B8933F);
          transform: translateX(2px);
        }

        .vss-progress-bar-wrap {
          width: 100%;
          height: 2px;
          background: var(--line, #E2E0DA);
          margin-top: 36px;
          border-radius: 2px;
          overflow: hidden;
        }

        .vss-progress-bar-fill {
          height: 100%;
          background: var(--gold, #B8933F);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>

      {/* Moving Typography Seam */}
      <div className="vss-motion-seam" aria-hidden="true">
        <div className="vss-motion-track">
          {[...states, ...states].map((st, i) => (
            <span key={`${st.id}-${i}`} className="vss-motion-item">
              <span>{st.label}</span>
              <span className="vss-motion-separator">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="vss-shell">
        <div className="vss-header">
          <div>
            <p className="vss-eyebrow">Start from where you are</p>
            <h2 className="vss-title">Where is your venture today?</h2>
          </div>
          <Link className="vss-header-action" href="/apply/start?path=founder">
            Tell us what you&apos;re building <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* State Selector Rail (No 01-08 numbering) */}
        <div className="vss-rail-container">
          <div className="vss-rail" ref={railRef} role="tablist" aria-label="Venture entry states">
            {states.map((st, idx) => (
              <button
                key={st.id}
                role="tab"
                id={`vss-tab-${st.id}`}
                aria-selected={idx === activeIndex}
                aria-controls={`vss-panel-${st.id}`}
                className={`vss-tab ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => goToState(idx)}
              >
                <span>{st.label}</span>
                <span className="vss-tab-active-line" />
              </button>
            ))}
          </div>
        </div>

        {/* Dominant Image & Editorial Composition */}
        <div 
          className="vss-composition"
          id={`vss-panel-${activeState.id}`}
          role="tabpanel"
          aria-labelledby={`vss-tab-${activeState.id}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Dominant Image Stage (60%) */}
          <div className="vss-media-stage">
            <Image
              key={activeState.image}
              src={activeState.image}
              alt={activeState.alt}
              fill
              priority
              unoptimized
              className="vss-img"
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </div>

          {/* Clean Content Panel (40%) — No 01/08 counter */}
          <div className="vss-content-panel">
            <h3 className="vss-state-name">{activeState.title}</h3>
            <p className="vss-state-desc">{activeState.summary}</p>

            <div className="vss-action-row">
              <Link className="vss-cta-link" href="/apply/start?path=founder">
                Tell us what you&apos;re building <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="vss-progress-bar-wrap" aria-hidden="true">
              <div 
                className="vss-progress-bar-fill"
                style={{ width: `${((activeIndex + 1) / states.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
