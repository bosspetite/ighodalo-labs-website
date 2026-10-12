import React from 'react';
import Link from 'next/link';

export default function HowItWorksCTA() {
  return (
    <section className="hiw-cta-section" aria-label="Build with Ighodalo Labs">
      <style>{`
        .hiw-cta-section {
          background-color: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: 130px 0 140px;
          border-top: 1px solid rgba(245, 244, 241, 0.12);
          position: relative;
        }

        .hiw-cta-shell {
          max-width: var(--shell, 1200px);
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        .hiw-cta-inner {
          max-width: 820px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .hiw-cta-eyebrow {
          font: 500 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text, #7A5F1E);
          margin: 0;
        }

        .hiw-cta-headline {
          font: 700 clamp(40px, 5.2vw, 68px)/1.04 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.04em;
          color: #F5F4F1;
          margin: 0;
        }

        .hiw-cta-support {
          font-size: clamp(17px, 2vw, 20px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
          max-width: 620px;
        }

        .hiw-cta-actions {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .hiw-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 32px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          transition: background-color 0.2s ease, color 0.2s ease,
                      border-color 0.2s ease, transform 0.2s ease;
        }

        .hiw-cta-btn:hover {
          background: #F5F4F1;
          color: #183A37;
          border-color: #F5F4F1;
          transform: translateY(-1px);
        }

        .hiw-cta-link {
          font: 600 14px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.04em;
          color: #F5F4F1;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }

        .hiw-cta-link:hover {
          color: var(--gold-text, #7A5F1E);
        }

        @media (max-width: 600px) {
          .hiw-cta-section {
            padding: 80px 0 90px;
          }

          .hiw-cta-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .hiw-cta-btn {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <div className="hiw-cta-shell">
        <div className="hiw-cta-inner">
          <span className="hiw-cta-eyebrow">The Next Company</span>
          <h2 className="hiw-cta-headline">Have something worth building?</h2>
          <p className="hiw-cta-support">
            We would love to understand where you are and what you are working on. Tell us about your company, your current constraint, and where you want to go.
          </p>
          <div className="hiw-cta-actions">
            <Link className="hiw-cta-btn" href="/apply/start?path=founder">
              Apply as a Founder
            </Link>
            <Link className="hiw-cta-link" href="/contact">
              Talk to us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

