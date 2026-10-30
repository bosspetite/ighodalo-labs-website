'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';

const entryStates = [
  {
    num: '01',
    name: 'Idea',
    desc: 'A problem, conviction or opportunity worth exploring.',
    side: 'left'
  },
  {
    num: '02',
    name: 'Opportunity',
    desc: 'A clearer market opportunity supported by early insight or demand.',
    side: 'left'
  },
  {
    num: '03',
    name: 'Prototype',
    desc: 'Early proof of concept or technical validation.',
    side: 'left'
  },
  {
    num: '04',
    name: 'Product',
    desc: 'A functional product seeking stronger execution.',
    side: 'left'
  },
  {
    num: '05',
    name: 'Early venture',
    desc: 'An active company navigating initial market traction.',
    side: 'right'
  },
  {
    num: '06',
    name: 'Existing business',
    desc: 'An operating business looking for technology or growth leverage.',
    side: 'right'
  },
  {
    num: '07',
    name: 'Operating company',
    desc: 'An established company pursuing a new product, market or strategic opportunity.',
    side: 'right'
  }
];

export default function EntryConvergence() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('forward');
  /*
    This flag exists only to hold the animation classes back until hydration,
    so the server and client markup agree. It used to be state set from an
    effect, which React 19 flags. useSyncExternalStore is the hook built for
    exactly this: false during server rendering, true on the client, with no
    effect and no extra render pass. The store never changes, so subscribe is
    a no-op. Code Review #24.
  */
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const selectState = useCallback((targetIndex) => {
    if (targetIndex === activeIndex) return;
    const dir = targetIndex > activeIndex ? 'forward' : 'backward';
    setDirection(dir);
    setActiveIndex(targetIndex);
  }, [activeIndex]);

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectState(index);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % entryStates.length;
      selectState(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + entryStates.length) % entryStates.length;
      selectState(prev);
    }
  };

  const leftStates = entryStates.filter((s) => s.side === 'left');
  const rightStates = entryStates.filter((s) => s.side === 'right');
  const currentState = entryStates[activeIndex];

  const animationStateClass = mounted
    ? inView
      ? 'ec-animated'
      : 'ec-pre-animate'
    : '';

  return (
    <section
      ref={sectionRef}
      className={`ec-section ${animationStateClass}`}
      id="entry-states"
      aria-label="Entry States Interactive Diagram"
    >
      <style>{`
        .ec-section {
          background-color: var(--white, #FFFFFF);
          padding: 80px 0 92px;
          border-bottom: 1px solid var(--line, #E5E5E0);
          position: relative;
          overflow: hidden;
        }

        .ec-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* ================= HEADING ================= */
        .ec-heading-wrap {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          margin-bottom: 44px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--line, #EAEAE6);
          opacity: 1;
          transform: translateY(0);
        }

        .ec-pre-animate .ec-heading-wrap {
          opacity: 0;
          transform: translateY(12px);
        }

        .ec-animated .ec-heading-wrap {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ec-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          margin: 0 0 14px;
        }

        .ec-title {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: clamp(36px, 4.4vw, 56px);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .ec-support {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 18px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
          max-width: 440px;
          margin: 0;
        }

        /* ================= DESKTOP CONVERGENCE ( > 860px ) ================= */
        .ec-desktop-layout {
          display: grid;
          grid-template-columns: 1fr 360px 1fr;
          gap: 32px;
          align-items: center;
          position: relative;
          min-height: 350px;
        }

        .ec-wing {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 330px;
          position: relative;
          z-index: 2;
        }

        /* Refined Editorial Row */
        .ec-node-row {
          background: #F5F4F1;
          border: 1px solid rgba(24, 58, 55, 0.14);
          border-radius: 2px;
          padding: 12px 18px;
          cursor: pointer;
          position: relative;
          box-shadow: 0 1px 2px rgba(28, 28, 28, 0.04);
          text-align: left;
          opacity: 1;
          transform: translateY(0);
          transition: border-color 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.18s ease;
        }

        .ec-node-row:focus-visible {
          outline: 2px solid var(--gold, #B8933F);
          outline-offset: 2px;
        }

        .ec-pre-animate .ec-node-row {
          opacity: 0;
          transform: translateY(10px);
        }

        .ec-animated .ec-node-row {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, background-color 0.18s ease;
        }

        /* Staggered entrance */
        .ec-animated .ec-wing-left .ec-node-row:nth-child(1) { transition-delay: 0.08s; }
        .ec-animated .ec-wing-left .ec-node-row:nth-child(2) { transition-delay: 0.15s; }
        .ec-animated .ec-wing-left .ec-node-row:nth-child(3) { transition-delay: 0.22s; }
        .ec-animated .ec-wing-left .ec-node-row:nth-child(4) { transition-delay: 0.29s; }

        .ec-animated .ec-wing-right .ec-node-row:nth-child(1) { transition-delay: 0.08s; }
        .ec-animated .ec-wing-right .ec-node-row:nth-child(2) { transition-delay: 0.15s; }
        .ec-animated .ec-wing-right .ec-node-row:nth-child(3) { transition-delay: 0.22s; }
        .ec-animated .ec-wing-right .ec-node-row:nth-child(4) { transition-delay: 0.29s; }

        /* Desktop Hover: immediate responsive translation toward center */
        .ec-wing-left .ec-node-row:hover {
          border-color: var(--forest, #183A37);
          background: #FFFFFF;
          transform: translateX(3px);
        }

        .ec-wing-right .ec-node-row:hover {
          border-color: var(--forest, #183A37);
          background: #FFFFFF;
          transform: translateX(-3px);
        }

        /* Desktop Active / Selected State */
        .ec-wing-left .ec-node-row.active {
          border-color: var(--forest, #183A37);
          border-left: 3px solid var(--forest, #183A37);
          background: #FFFFFF;
          transform: translateX(4px);
        }

        .ec-wing-right .ec-node-row.active {
          border-color: var(--forest, #183A37);
          border-right: 3px solid var(--forest, #183A37);
          background: #FFFFFF;
          transform: translateX(-4px);
        }

        .ec-node-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ec-node-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ec-node-num {
          font-family: 'Space Grotesk', monospace;
          font-size: 12px;
          font-weight: 500;
          color: var(--gold-text, #7A5F1E);
          letter-spacing: 0.04em;
          background: none;
          padding: 0;
        }

        .ec-node-row.active .ec-node-num {
          color: var(--forest, #183A37);
          font-weight: 700;
        }

        .ec-node-title {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 15.5px;
          font-weight: 600;
          color: var(--ink, #1C1C1C);
          margin: 0;
          letter-spacing: -0.01em;
        }

        .ec-node-arrow {
          font-size: 13px;
          color: #9A9890;
          transition: color 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ec-wing-left .ec-node-row:hover .ec-node-arrow,
        .ec-wing-left .ec-node-row.active .ec-node-arrow {
          color: var(--forest, #183A37);
          transform: translateX(3px);
        }

        .ec-wing-right .ec-node-row:hover .ec-node-arrow,
        .ec-wing-right .ec-node-row.active .ec-node-arrow {
          color: var(--forest, #183A37);
          transform: translateX(-3px);
        }

        /* SVG Canvas & Connectors */
        .ec-svg-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .ec-connector-line {
          stroke: #DCD9D0;
          stroke-width: 1.25;
          fill: none;
          stroke-dasharray: 4 4;
          opacity: 0.55;
          transition: stroke 0.22s ease, stroke-width 0.22s ease, opacity 0.22s ease, filter 0.22s ease;
        }

        .ec-pre-animate .ec-connector-line {
          stroke-dasharray: 220;
          stroke-dashoffset: 220;
        }

        .ec-animated .ec-connector-line {
          stroke-dashoffset: 0;
          transition: stroke-dashoffset 0.65s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.22s ease, stroke-width 0.22s ease, opacity 0.22s ease, filter 0.22s ease;
        }

        .ec-connector-line.active {
          stroke: var(--gold, #B8933F) !important;
          stroke-width: 2.2 !important;
          stroke-dasharray: none !important;
          opacity: 1 !important;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.12));
        }

        /* ================= CENTRAL SIGNATURE FOREST GREEN HERO PANEL ================= */
        .ec-center-hub {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 3;
        }

        .ec-hero-panel {
          background: var(--forest, #183A37);
          color: #F5F4F1;
          padding: 26px 24px 22px;
          border-radius: 2px;
          border: 1px solid rgba(245, 244, 241, 0.16);
          box-shadow: 0 1px 2px rgba(28, 28, 28, 0.06), 0 2px 8px rgba(28, 28, 28, 0.06);
          position: relative;
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
          opacity: 1;
          transform: translateY(0);
          transition: border-color 0.18s ease;
        }

        .ec-pre-animate .ec-hero-panel {
          opacity: 0;
          transform: translateY(8px);
        }

        .ec-animated .ec-hero-panel {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.3s;
        }

        .ec-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(245, 244, 241, 0.14);
        }

        .ec-panel-eyebrow {
          font: 500 11px/1.2 'Space Grotesk', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #D8C89C;
          margin: 0;
        }

        .ec-panel-counter {
          font: 500 11px 'Space Grotesk', monospace;
          color: #D8C89C;
          letter-spacing: 0.1em;
        }

        .ec-panel-brand {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #F5F4F1;
          margin: 0 0 14px;
          line-height: 1.1;
        }

        /* Content Slider Viewport */
        .ec-carousel-viewport {
          position: relative;
          min-height: 94px;
          overflow: hidden;
        }

        .ec-slide {
          position: relative;
          width: 100%;
        }

        .ec-slide-forward {
          animation: ecSlideForward 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .ec-slide-backward {
          animation: ecSlideBackward 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes ecSlideForward {
          from {
            opacity: 0;
            transform: translateX(16px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes ecSlideBackward {
          from {
            opacity: 0;
            transform: translateX(-16px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .ec-state-tag-row {
          display: flex;
          align-items: baseline;
          gap: 9px;
          margin-bottom: 7px;
        }

        .ec-state-num {
          font: 500 12px 'Space Grotesk', monospace;
          color: #D8C89C;
          letter-spacing: 0.06em;
        }

        .ec-state-tag {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 21px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #F5F4F1;
          margin: 0;
          line-height: 1.15;
        }

        .ec-state-desc {
          font-family: 'Hanken Grotesk', sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.58;
          color: rgba(245, 244, 241, 0.74);
          margin: 0;
        }

        /* 8-Segment Progress Indicator */
        .ec-progress-bar {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 18px;
          padding-top: 12px;
          border-top: 1px solid rgba(245, 244, 241, 0.14);
        }

        .ec-progress-segment {
          flex: 1;
          height: 2px;
          border-radius: 0;
          background: rgba(245, 244, 241, 0.2);
          transition: background-color 0.18s ease;
          cursor: pointer;
        }

        .ec-progress-segment:hover {
          background: rgba(245, 244, 241, 0.45);
        }

        .ec-progress-segment.active {
          background: var(--gold, #B8933F);
          height: 2px;
          transform: none;
        }

        /* ================= MOBILE VIEW ( <= 860px ) ================= */
        .ec-mobile-layout {
          display: none;
        }

        @media (max-width: 860px) {
          .ec-section {
            padding: 56px 0 64px;
          }

          .ec-heading-wrap {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            margin-bottom: 24px;
            padding-bottom: 18px;
          }

          .ec-desktop-layout {
            display: none;
          }

          .ec-mobile-layout {
            display: block;
            width: 100%;
          }

          /* Mobile Editorial List of 8 items at top */
          .ec-mobile-list {
            display: flex;
            flex-direction: column;
            border-top: 1px solid rgba(24, 58, 55, 0.16);
            margin-bottom: 24px;
          }

          .ec-mobile-row-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 13px 8px;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
            cursor: pointer;
            transition: background 0.18s ease, border-color 0.18s ease, padding 0.18s ease;
            border-left: 3px solid transparent;
            background: #FFFFFF;
            border-radius: 0;
          }

          .ec-mobile-row-item:focus-visible {
            outline: 2px solid var(--gold, #B8933F);
          }

          .ec-mobile-row-item.active {
            background: #FFFFFF;
            border-left: 3px solid var(--forest, #183A37);
            padding-left: 12px;
          }

          .ec-mobile-item-left {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .ec-mobile-item-num {
            font-family: 'Space Grotesk', monospace;
            font-size: 12px;
            font-weight: 500;
            color: var(--gold-text, #7A5F1E);
            min-width: 22px;
          }

          .ec-mobile-row-item.active .ec-mobile-item-num {
            color: var(--forest, #183A37);
            font-weight: 700;
          }

          .ec-mobile-item-title {
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 15.5px;
            font-weight: 600;
            color: var(--ink, #1C1C1C);
            margin: 0;
            letter-spacing: -0.01em;
          }

          .ec-mobile-item-arrow {
            font-size: 13px;
            color: #9A9890;
            transition: color 0.18s ease, transform 0.18s ease;
          }

          .ec-mobile-row-item.active .ec-mobile-item-arrow {
            color: var(--forest, #183A37);
            transform: translate(2px, 2px);
          }

          /* Mobile Signature Forest Green Hero Panel positioned BELOW listed items */
          .ec-mobile-hero-wrap {
            position: relative;
          }

          .ec-mobile-hero-panel {
            background: var(--forest, #183A37);
            color: #F5F4F1;
            padding: 22px 18px 18px;
            border-radius: 2px;
            border: 1px solid rgba(245, 244, 241, 0.16);
            box-shadow: 0 1px 2px rgba(28, 28, 28, 0.06), 0 2px 8px rgba(28, 28, 28, 0.06);
            box-sizing: border-box;
            overflow: hidden;
          }

          .ec-mobile-viewport {
            min-height: 84px;
            overflow: hidden;
            position: relative;
          }

          .ec-mobile-state-tag-row {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 6px;
          }

          .ec-mobile-state-num {
            font: 500 12px 'Space Grotesk', monospace;
            color: #D8C89C;
          }

          .ec-mobile-state-title {
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 19px;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: #F5F4F1;
            margin: 0;
            line-height: 1.15;
          }

          .ec-mobile-state-desc {
            font-family: 'Hanken Grotesk', sans-serif;
            font-size: 13.5px;
            line-height: 1.55;
            color: rgba(245, 244, 241, 0.74);
            margin: 0;
          }
        }

        /* ================= PREFERS-REDUCED-MOTION ================= */
        @media (prefers-reduced-motion: reduce) {
          .ec-heading-wrap,
          .ec-node-row,
          .ec-connector-line,
          .ec-hero-panel,
          .ec-node-arrow,
          .ec-slide,
          .ec-progress-segment {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
            animation: none !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>

      <div className="ec-shell">
        {/* Section Heading */}
        <div className="ec-heading-wrap">
          <div>
            <p className="ec-eyebrow">Entry States</p>
            <h2 className="ec-title">Start from where you are.</h2>
          </div>
          <p className="ec-support">
            A company can come to Ighodalo Labs at different points. These are possible starting states, not steps in a linear lifecycle.
          </p>
        </div>

        {/* ================= DESKTOP CONVERGENCE DIAGRAM ================= */}
        <div className="ec-desktop-layout">
          {/* Left Wing Nodes (01 to 04) */}
          <div className="ec-wing ec-wing-left" role="tablist" aria-label="Early Stage Entry States">
            {leftStates.map((st, i) => {
              const globalIndex = i;
              const isActive = activeIndex === globalIndex;
              return (
                <div
                  key={st.num}
                  className={`ec-node-row ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => selectState(globalIndex)}
                  onClick={() => selectState(globalIndex)}
                  onKeyDown={(e) => handleKeyDown(e, globalIndex)}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-label={`Entry State ${st.num}: ${st.name}`}
                >
                  <div className="ec-node-top">
                    <div className="ec-node-meta">
                      <span className="ec-node-num">{st.num}</span>
                      <h3 className="ec-node-title">{st.name}</h3>
                    </div>
                    <span className="ec-node-arrow" aria-hidden="true">→</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central Hero Carousel Panel (Light Theme) */}
          <div className="ec-center-hub">
            <div className="ec-hero-panel">
              <div className="ec-panel-header">
                <p className="ec-panel-eyebrow">Start Here</p>
                <span className="ec-panel-counter">
                  {currentState.num} / 07
                </span>
              </div>

              <h4 className="ec-panel-brand">Ighodalo Labs</h4>

              <div className="ec-carousel-viewport" aria-live="polite">
                <div
                  key={currentState.num}
                  className={`ec-slide ${direction === 'forward' ? 'ec-slide-forward' : 'ec-slide-backward'}`}
                >
                  <div className="ec-state-tag-row">
                    <span className="ec-state-num">{currentState.num}</span>
                    <h5 className="ec-state-tag">{currentState.name}</h5>
                  </div>
                  <p className="ec-state-desc">{currentState.desc}</p>
                </div>
              </div>

              {/* 8-Segment Progress Bar */}
              <div className="ec-progress-bar" aria-hidden="true">
                {entryStates.map((_, idx) => (
                  <span
                    key={idx}
                    className={`ec-progress-segment ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => selectState(idx)}
                    title={`Go to state ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Wing Nodes (05 to 08) */}
          <div className="ec-wing ec-wing-right" role="tablist" aria-label="Maturity Stage Entry States">
            {rightStates.map((st, i) => {
              const globalIndex = i + 4;
              const isActive = activeIndex === globalIndex;
              return (
                <div
                  key={st.num}
                  className={`ec-node-row ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => selectState(globalIndex)}
                  onClick={() => selectState(globalIndex)}
                  onKeyDown={(e) => handleKeyDown(e, globalIndex)}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-label={`Entry State ${st.num}: ${st.name}`}
                >
                  <div className="ec-node-top">
                    <span className="ec-node-arrow" aria-hidden="true">←</span>
                    <div className="ec-node-meta">
                      <h3 className="ec-node-title">{st.name}</h3>
                      <span className="ec-node-num">{st.num}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SVG Connectors Canvas (viewBox: 0 0 1000 330) */}
          <svg
            className="ec-svg-canvas"
            viewBox="0 0 1000 330"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Left Connectors (Rows 01 to 04 into Hub) */}
            {leftStates.map((st, i) => {
              const startY = 26 + i * 92;
              const isActive = activeIndex === i;
              return (
                <path
                  key={st.num}
                  d={`M 315 ${startY} C 370 ${startY}, 365 165, 410 165`}
                  className={`ec-connector-line ${isActive ? 'active' : ''}`}
                />
              );
            })}

            {/* Right Connectors (Rows 05 to 08 into Hub) */}
            {rightStates.map((st, i) => {
              const startY = 26 + i * 92;
              const isActive = activeIndex === i + 4;
              return (
                <path
                  key={st.num}
                  d={`M 685 ${startY} C 630 ${startY}, 635 165, 590 165`}
                  className={`ec-connector-line ${isActive ? 'active' : ''}`}
                />
              );
            })}

            {/* Ingress Anchor Nodes on Hub Periphery */}
            <circle cx="410" cy="165" r="3.5" fill="#B8933F" opacity="0.9" />
            <circle cx="590" cy="165" r="3.5" fill="#B8933F" opacity="0.9" />
          </svg>
        </div>

        {/* ================= MOBILE VIEW (Editorial Rows ABOVE + Light Panel BELOW) ================= */}
        <div className="ec-mobile-layout">
          {/* Editorial Rows of 8 items */}
          <div className="ec-mobile-list" role="tablist" aria-label="Entry States List">
            {entryStates.map((st, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={st.num}
                  className={`ec-mobile-row-item ${isActive ? 'active' : ''}`}
                  onClick={() => selectState(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-label={`Entry State ${st.num}: ${st.name}`}
                >
                  <div className="ec-mobile-item-left">
                    <span className="ec-mobile-item-num">{st.num}</span>
                    <h3 className="ec-mobile-item-title">{st.name}</h3>
                  </div>
                  <span className="ec-mobile-item-arrow" aria-hidden="true">↘</span>
                </div>
              );
            })}
          </div>

          {/* Active Information Panel positioned BELOW the listed items */}
          <div className="ec-mobile-hero-wrap">
            <div className="ec-mobile-hero-panel">
              <div className="ec-panel-header">
                <p className="ec-panel-eyebrow">Start Here</p>
                <span className="ec-panel-counter">
                  {currentState.num} / 07
                </span>
              </div>

              <h4 className="ec-panel-brand" style={{ margin: '0 0 12px', fontSize: '18px' }}>
                Ighodalo Labs
              </h4>

              <div className="ec-mobile-viewport" aria-live="polite">
                <div
                  key={currentState.num}
                  className={`ec-slide ${direction === 'forward' ? 'ec-slide-forward' : 'ec-slide-backward'}`}
                >
                  <div className="ec-mobile-state-tag-row">
                    <span className="ec-mobile-state-num">{currentState.num}</span>
                    <h5 className="ec-mobile-state-title">{currentState.name}</h5>
                  </div>
                  <p className="ec-mobile-state-desc">{currentState.desc}</p>
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="ec-progress-bar" style={{ marginTop: '12px', paddingTop: '8px' }} aria-hidden="true">
                {entryStates.map((_, idx) => (
                  <span
                    key={idx}
                    className={`ec-progress-segment ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => selectState(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
