import Link from 'next/link';

export default function HeroEditorial() {
  return (
    <section className="hero-editorial" aria-label="Ighodalo Labs sovereign institutional introduction">
      <style>{`
        .hero-editorial {
          background-color: var(--forest, #183A37);
          color: var(--warm, #F5F4F1);
          padding: clamp(64px, 8vw, 110px) 0 clamp(72px, 9vw, 120px);
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(245, 244, 241, 0.1);
        }

        .hero-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
          position: relative;
          z-index: 2;
        }

        /* QClay Inspired Technical Coordinates Bar */
        .hero-coordinates-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: clamp(36px, 5vw, 64px);
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(245, 244, 241, 0.14);
        }

        .hero-coords-left {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .hero-coord-tag {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.65);
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .hero-coord-tag b {
          color: #FFFFFF;
          font-weight: 600;
        }

        .hero-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: rgba(184, 147, 63, 0.14);
          border: 1px solid rgba(184, 147, 63, 0.35);
          padding: 6px 14px;
          border-radius: 2px;
          font: 600 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.05em;
          color: #E6CE94;
        }

        .hero-status-indicator {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: var(--gold, #B8933F);
          box-shadow: 0 0 0 3px rgba(184, 147, 63, 0.25);
        }

        /* Oversized Display Typography */
        .hero-title-cluster {
          margin-bottom: clamp(32px, 4.5vw, 60px);
        }

        .hero-main-title {
          font: 700 clamp(54px, 8.8vw, 128px)/0.9 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.045em;
          color: #FFFFFF;
          margin: 0;
          text-transform: none;
          max-width: 1100px;
        }

        .hero-main-title span {
          display: block;
        }

        .hero-main-title .hero-title-accent {
          color: rgba(245, 244, 241, 0.92);
        }

        /* Asymmetric Narrative Grid */
        .hero-grid-split {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(280px, 0.9fr);
          gap: clamp(40px, 6vw, 88px);
          align-items: end;
        }

        @media (max-width: 900px) {
          .hero-grid-split {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }

        .hero-prose-block {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .hero-lead-statement {
          font-size: clamp(20px, 2.2vw, 28px);
          line-height: 1.4;
          color: rgba(245, 244, 241, 0.94);
          margin: 0;
          font-weight: 400;
          letter-spacing: -0.015em;
          max-width: 680px;
        }

        .hero-credo-subtext {
          font: 500 clamp(15px, 1.4vw, 17px)/1.55 'Space Grotesk', sans-serif;
          color: rgba(245, 244, 241, 0.68);
          margin: 0;
          max-width: 580px;
        }

        .hero-actions-container {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }

        .hero-action-buttons {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          width: 100%;
        }

        .hero-btn-founder {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 34px;
          background-color: var(--warm, #F5F4F1);
          color: var(--forest, #183A37);
          font: 600 13.5px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 3px;
          transition: background-color 0.2s ease, transform 0.15s ease;
          min-height: 48px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .hero-btn-founder:hover {
          background-color: #FFFFFF;
          transform: translateY(-1px);
        }

        .hero-link-builders {
          font: 600 13.5px/1.3 'Space Grotesk', sans-serif;
          color: var(--warm, #F5F4F1);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          border-bottom: 1.5px solid var(--gold, #B8933F);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .hero-link-builders:hover {
          color: #E6CE94;
          transform: translateX(2px);
        }

        .hero-anchor-cue {
          font: 500 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(245, 244, 241, 0.45);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color 0.2s ease;
        }

        .hero-anchor-cue:hover {
          color: var(--warm, #F5F4F1);
        }

        @media (max-width: 600px) {
          .hero-coordinates-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .hero-btn-founder {
            width: 100%;
          }
          .hero-action-buttons {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="hero-shell">
        <div className="hero-coordinates-bar">
          <div className="hero-coords-left">
            <span className="hero-coord-tag">
              Architecture: <b>AI-Native Venture Studio</b>
            </span>
            <span className="hero-coord-tag">
              Origin: <b>Lagos · Africa &amp; Global</b>
            </span>
          </div>

          <div className="hero-status-pill" role="status">
            <span className="hero-status-indicator" aria-hidden="true" />
            <span>Venture intake opens January 2027</span>
          </div>
        </div>

        <div className="hero-title-cluster">
          <h1 className="hero-main-title">
            <span>We build</span>
            <span className="hero-title-accent">companies.</span>
          </h1>
        </div>

        <div className="hero-grid-split">
          <div className="hero-prose-block">
            <p className="hero-lead-statement">
              Ighodalo Labs is an AI-native, builders-first Venture Studio. We bring founders, multidisciplinary builders, and execution together to build practical African companies.
            </p>
            <p className="hero-credo-subtext">
              Companies create opportunities. Opportunities create meaningful economic choice.
            </p>
          </div>

          <div className="hero-actions-container">
            <div className="hero-action-buttons">
              <Link className="hero-btn-founder" href="/apply/start?path=founder">
                Register as a founder
              </Link>
              <Link className="hero-link-builders" href="/apply/start?path=builder">
                Join the Builders Network <span aria-hidden="true">→</span>
              </Link>
            </div>

            <a className="hero-anchor-cue" href="#infrastructure">
              Explore our operating model <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
