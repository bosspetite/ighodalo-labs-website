'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const pathways = [
  {
    num: '01',
    name: 'Operate',
    summary: 'Self sustaining growth funded directly by operating revenue and customer demand.'
  },
  {
    num: '02',
    name: 'Partner',
    summary: 'Strategic distribution alliances through established commercial networks.'
  },
  {
    num: '03',
    name: 'Capital',
    summary: 'Growth investment when unit economics, customer demand, and retention are proven.'
  },
  {
    num: '04',
    name: 'Programmes',
    summary: 'Targeted platforms and global networks where specific regulatory or geographical leverage is needed.'
  }
];

export default function WhatHappensNext() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      className="whn-section"
      id="what-happens-next"
      aria-label="The Horizon: Evidence opens the right path"
    >
      <style>{`
        .whn-section {
          position: relative;
          background: linear-gradient(
            to right,
            rgba(12, 32, 23, 0.94) 0%,
            rgba(12, 32, 23, 0.88) 42%,
            rgba(12, 32, 23, 0.72) 100%
          ),
          url('/images/horizon-panoramic.jpg') center center / cover no-repeat;
          color: #FFFFFF;
          padding: 130px 0 140px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .whn-section {
            padding: 64px 0 74px;
          }
        }

        .whn-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
          position: relative;
          z-index: 2;
        }

        @media (max-width: 480px) {
          .whn-shell {
            padding: 0 20px;
          }
        }

        .whn-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 64px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .whn-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }

        /* Left Narrative */
        .whn-narrative {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-width: 520px;
        }

        .whn-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .whn-title {
          font: 700 clamp(36px, 4.4vw, 52px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0;
        }

        .whn-lead {
          font-size: 16px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.85);
          margin: 0 0 12px;
        }

        .whn-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: fit-content;
          padding: 12px 24px;
          min-height: 44px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          background: transparent;
          color: #FFFFFF;
          font: 600 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          text-decoration: none;
          border-radius: 3px;
          transition: all 0.2s ease;
        }

        .whn-btn:hover {
          background: #FFFFFF;
          color: var(--forest, #183A37);
          border-color: #FFFFFF;
          transform: translateY(-1px);
        }

        /* Right Minimal Pathway List */
        .whn-pathways {
          border-left: 1px solid rgba(255, 255, 255, 0.2);
          padding-left: 48px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        @media (max-width: 900px) {
          .whn-pathways {
            border-left: none;
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            padding-left: 0;
            padding-top: 32px;
          }
        }

        .whn-item {
          background: transparent;
          border: none;
          padding: 0;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: opacity 0.2s ease;
        }

        .whn-item-header {
          display: flex;
          align-items: baseline;
          gap: 16px;
        }

        .whn-num {
          font: 600 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          color: var(--gold, #B8933F);
        }

        .whn-name {
          font: 700 clamp(20px, 2.2vw, 24px)/1.2 'Hanken Grotesk', sans-serif;
          color: rgba(255, 255, 255, 0.65);
          transition: color 0.2s ease;
        }

        .whn-item:hover .whn-name,
        .whn-item.is-active .whn-name {
          color: #FFFFFF;
        }

        .whn-summary {
          font-size: 13.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.72);
          margin: 0;
          padding-left: 32px;
        }

        /* Subtle Corner Watermark */
        .whn-watermark {
          position: absolute;
          bottom: 24px;
          right: 24px;
          font: 600 10.5px/1.3 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
          text-align: right;
          pointer-events: none;
        }
      `}</style>

      <div className="whn-shell">
        <div className="whn-grid">
          <div className="whn-narrative">
            <span className="whn-eyebrow">The Horizon</span>
            <h2 className="whn-title">Evidence opens the right path.</h2>
            <p className="whn-lead">
              There is no single destination. Real customer evidence and unit economics reveal what the company should do next.
            </p>
            <Link className="whn-btn" href="/about">
              Our approach <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="whn-pathways" role="tablist" aria-label="Horizon pathways">
            {pathways.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`whn-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="whn-item-header">
                    <span className="whn-num">{item.num}</span>
                    <span className="whn-name">{item.name}</span>
                  </div>
                  {isActive && <p className="whn-summary">{item.summary}</p>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="whn-watermark" aria-hidden="true">
          <div>REAL COMPANIES.</div>
          <div>LASTING IMPACT.</div>
        </div>
      </div>
    </section>
  );
}
