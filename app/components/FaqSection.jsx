import Link from 'next/link';
import { FAQS } from '../../lib/studio-content.mjs';

/*
  The FAQ lives inside How it works rather than on a page of its own.

  One flat list, collapsed. The FAQPage structured data carries the full
  answers, so search and AI tools read all ten even though the page keeps
  them closed.
*/
export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
};

export default function FaqSection() {
  return (
    <section className="faq-section" id="faq" aria-label="Common questions">
      <style>{`
        /*
          Milk, not warm grey. The section above this one on How it works is
          already warm grey, and two identical grounds in a row break the
          page rhythm every other page keeps.
        */
        .faq-section {
          background-color: #F5F4F1;
          --gold-text: #7A5F1E;
          color: #4A5052;
          padding: clamp(64px, 7.5vw, 104px) 0;
          scroll-margin-top: 90px;
        }

        .faq-shell {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: clamp(28px, 5vw, 80px);
          align-items: start;
        }

        @media (max-width: 900px) {
          .faq-shell { grid-template-columns: 1fr; gap: 32px; }
        }

        .faq-rail {
          position: sticky;
          top: 100px;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        @media (max-width: 900px) {
          .faq-rail { position: static; }
        }

        .faq-eyebrow {
          margin: 0;
          font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text);
        }

        .faq-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: clamp(24px, 2.6vw, 34px);
          font-weight: 700;
          line-height: 1.16;
          letter-spacing: -0.03em;
          color: #183A37;
          text-wrap: balance;
        }

        .faq-note {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.6;
          color: #4A5052;
        }

        .faq-rail-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 44px;
          font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #183A37;
          text-decoration: none;
          border-bottom: 1px solid rgba(24, 58, 55, 0.3);
          align-self: flex-start;
          transition: color 220ms ease, border-color 220ms ease;
        }

        .faq-rail-link:hover {
          color: var(--gold-text);
          border-color: var(--gold-text);
        }

        .faq-list {
          border-top: 1px solid rgba(24, 58, 55, 0.28);
        }

        .faq-item {
          border-bottom: 1px solid rgba(24, 58, 55, 0.12);
        }

        .faq-q {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 15px 2px;
          min-height: 48px;
          cursor: pointer;
          list-style: none;
          font-family: 'Hanken Grotesk', -apple-system, sans-serif;
          font-size: 16px;
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.01em;
          color: #183A37;
          transition: color 200ms ease;
        }

        .faq-q::-webkit-details-marker { display: none; }
        .faq-q::marker { content: ''; }

        .faq-q:hover { color: var(--gold-text); }

        .faq-q:focus-visible {
          outline: 2px solid #B8933F;
          outline-offset: 3px;
          border-radius: 2px;
        }

        .faq-sign {
          position: relative;
          flex-shrink: 0;
          width: 15px;
          height: 15px;
        }

        .faq-sign::before,
        .faq-sign::after {
          content: '';
          position: absolute;
          background: currentColor;
          transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease;
        }

        .faq-sign::before { left: 0; top: 6.5px; width: 15px; height: 2px; }
        .faq-sign::after { left: 6.5px; top: 0; width: 2px; height: 15px; }

        .faq-item[open] .faq-sign::after {
          transform: rotate(90deg);
          opacity: 0;
        }

        .faq-a {
          margin: 0;
          padding: 0 42px 19px 2px;
          max-width: 700px;
          font-size: 15.5px;
          line-height: 1.68;
          color: #4A5052;
        }

        @media (prefers-reduced-motion: no-preference) {
          .faq-item[open] .faq-a {
            animation: faq-reveal 320ms cubic-bezier(0.16, 1, 0.3, 1);
          }
        }

        @keyframes faq-reveal {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="faq-shell">
        <aside className="faq-rail">
          <p className="faq-eyebrow">Common questions</p>
          <h2 className="faq-title">Ten things worth knowing.</h2>
          <p className="faq-note">
            Tap a question to open it. If yours is not here, write to us and we will answer it ourselves.
          </p>
          <Link className="faq-rail-link" href="/contact">
            <span>Ask us directly</span>
            <span aria-hidden="true">→</span>
          </Link>
        </aside>

        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item">
              <summary className="faq-q">
                <span>{f.q}</span>
                <span className="faq-sign" aria-hidden="true" />
              </summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
