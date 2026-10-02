export default function AINativeOperatingLayer() {
  const capabilities = [
    {
      code: '01',
      title: 'Company Design & Strategy',
      text: 'Rapid domain synthesis, market structure analysis, competitive topology mapping, and financial stress testing.'
    },
    {
      code: '02',
      title: 'Software & Systems Synthesis',
      text: 'Accelerated codebase generation, automated security audits, contract verification, and interface architecture.'
    },
    {
      code: '03',
      title: 'Operational Telemetry',
      text: 'Real-time workflow monitoring, customer risk modeling, operational runbook generation, and decision support.'
    },
    {
      code: '04',
      title: 'Institutional Knowledge',
      text: 'Continuous institutional learning across ventures, ensuring proven patterns compound into studio-wide infrastructure.'
    }
  ];

  return (
    <section className="ai-operating-layer" aria-label="AI-native studio infrastructure">
      <style>{`
        .ai-operating-layer {
          background-color: var(--forest, #183A37);
          color: var(--warm, #F5F4F1);
          padding: clamp(90px, 10vw, 140px) 0;
          position: relative;
        }

        .ai-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .ai-header-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(280px, 1fr);
          gap: clamp(36px, 6vw, 80px);
          align-items: end;
          margin-bottom: clamp(60px, 7vw, 90px);
          padding-bottom: clamp(28px, 4vw, 44px);
          border-bottom: 1px solid rgba(245, 244, 241, 0.12);
        }

        @media (max-width: 900px) {
          .ai-header-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .ai-kicker {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 16px;
        }

        .ai-title {
          font: 700 clamp(36px, 4.6vw, 64px)/1.02 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0;
          text-wrap: balance;
        }

        .ai-lead {
          font-size: clamp(17px, 1.7vw, 20px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        .ai-capabilities-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(20px, 2.5vw, 32px);
          margin-bottom: clamp(48px, 6vw, 72px);
        }

        @media (max-width: 1024px) {
          .ai-capabilities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .ai-capabilities-grid {
            grid-template-columns: 1fr;
          }
        }

        .ai-capability-card {
          border-top: 1.5px solid rgba(184, 147, 63, 0.4);
          padding-top: 24px;
          display: flex;
          flex-direction: column;
        }

        .ai-capability-code {
          font: 700 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          color: var(--gold, #B8933F);
          margin-bottom: 14px;
        }

        .ai-capability-title {
          font: 700 20px/1.2 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          margin: 0 0 12px;
        }

        .ai-capability-text {
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.72);
          margin: 0;
        }

        /* Human Accountability Banner */
        .ai-accountability-banner {
          background-color: rgba(14, 34, 32, 0.6);
          border: 1px solid rgba(245, 244, 241, 0.1);
          border-left: 3px solid var(--gold, #B8933F);
          padding: clamp(24px, 3vw, 36px) clamp(24px, 3.5vw, 40px);
          border-radius: 2px;
          display: grid;
          grid-template-columns: auto 1fr;
          gap: clamp(20px, 3vw, 36px);
          align-items: center;
        }

        @media (max-width: 768px) {
          .ai-accountability-banner {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        .ai-banner-label {
          font: 600 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          white-space: nowrap;
        }

        .ai-banner-text {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.88);
          margin: 0;
        }
      `}</style>

      <div className="ai-shell">
        <div className="ai-header-grid">
          <div>
            <p className="ai-kicker">03 · Studio Leverage</p>
            <h2 className="ai-title">An operating layer, not an eligibility test.</h2>
          </div>
          <div>
            <p className="ai-lead">
              We do not require every company to be an AI startup. Instead, AI-native infrastructure runs through how we design companies, generate software, automate operational workflows, model financial risk, and accelerate market intelligence.
            </p>
          </div>
        </div>

        <div className="ai-capabilities-grid">
          {capabilities.map((item) => (
            <article key={item.code} className="ai-capability-card">
              <span className="ai-capability-code">{item.code} / Leverage</span>
              <h3 className="ai-capability-title">{item.title}</h3>
              <p className="ai-capability-text">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="ai-accountability-banner">
          <span className="ai-banner-label">Human Accountability</span>
          <p className="ai-banner-text">
            AI amplifies the speed, intelligence, and reach of our teams, but human judgment, commercial conviction, and ethical responsibility remain decisive at every stage.
          </p>
        </div>
      </div>
    </section>
  );
}
