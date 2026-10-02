export default function StudioInfrastructure() {
  const pillars = [
    {
      num: '01',
      title: 'Founders & Venture Leads',
      summary: 'Founders bring domain conviction, market insight, and the courage to build. The Studio works alongside founders and venture leads, never replacing them.',
      capabilities: ['Domain conviction', 'Market insight', 'Commercial commitment']
    },
    {
      num: '02',
      title: 'The Builders Network',
      summary: 'Elite software engineers, interface designers, data specialists, and operational architects contributing hands-on capability to active ventures.',
      capabilities: ['Senior software engineering', 'System design', 'AI infrastructure']
    },
    {
      num: '03',
      title: 'Adaptive Venture Pods',
      summary: 'Multidisciplinary execution units assembled around what a company specifically needs at that moment, rather than rigid staffing templates.',
      capabilities: ['Bespoke team sizing', 'Rapid product sprint cycles', 'Milestone velocity']
    },
    {
      num: '04',
      title: 'Institutional Governance',
      summary: 'Systematic evidence reviews, operational runbooks, and capital alignment that ensure discipline, momentum, and company durability.',
      capabilities: ['Milestone evidence reviews', 'Operational runbooks', 'Capital readiness']
    }
  ];

  const entryStates = [
    { num: '01', name: 'Idea', desc: 'Domain conviction, insight, or an unsolved market opening' },
    { num: '02', name: 'Opportunity', desc: 'Validated opening with addressable commercial demand' },
    { num: '03', name: 'Prototype', desc: 'Working model testing mechanics and feasibility' },
    { num: '04', name: 'Product', desc: 'Live software operating in recurring user workflows' },
    { num: '05', name: 'Early Venture', desc: 'Operating signals, active users, and customer feedback' },
    { num: '06', name: 'Operating Business', desc: 'Commercial operations building digital leverage' }
  ];

  return (
    <section id="infrastructure" className="studio-infra" aria-label="Company-building operating infrastructure">
      <style>{`
        .studio-infra {
          background-color: var(--warm, #F5F4F1);
          color: var(--ink, #1C1C1C);
          padding: clamp(80px, 9vw, 130px) 0 clamp(90px, 10vw, 140px);
          position: relative;
        }

        .infra-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .infra-header {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(280px, 1fr);
          gap: clamp(32px, 5vw, 72px);
          align-items: end;
          margin-bottom: clamp(56px, 7vw, 88px);
          padding-bottom: clamp(32px, 4vw, 48px);
          border-bottom: 1.5px solid rgba(28, 28, 28, 0.1);
        }

        @media (max-width: 900px) {
          .infra-header {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .infra-eyebrow {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 16px;
        }

        .infra-title {
          font: 700 clamp(36px, 4.8vw, 68px)/1.02 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
          text-wrap: balance;
        }

        .infra-lead {
          font-size: clamp(17px, 1.7vw, 20px);
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* 4 Pillars Grid with High Alpha Clarity & QClay Art Direction */
        .infra-pillars-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(18px, 2.2vw, 28px);
          margin-bottom: clamp(64px, 7vw, 96px);
        }

        @media (max-width: 1024px) {
          .infra-pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .infra-pillars-grid {
            grid-template-columns: 1fr;
          }
        }

        .infra-pillar-card {
          background-color: #FFFFFF;
          border-top: 3px solid var(--forest, #183A37);
          border-radius: 3px;
          padding: clamp(28px, 3vw, 36px) clamp(22px, 2.5vw, 28px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          box-shadow: 0 4px 20px rgba(24, 58, 55, 0.04);
          transition: transform 0.25s ease, border-top-color 0.25s ease, box-shadow 0.25s ease;
          position: relative;
        }

        .infra-pillar-card:hover {
          transform: translateY(-3px);
          border-top-color: var(--gold, #B8933F);
          box-shadow: 0 10px 32px rgba(24, 58, 55, 0.09);
        }

        .infra-pillar-num {
          font: 700 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          color: var(--gold, #B8933F);
        }

        .infra-pillar-title {
          font: 700 clamp(20px, 2vw, 24px)/1.2 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.02em;
          color: var(--forest, #183A37);
          margin: 12px 0 10px;
        }

        .infra-pillar-body {
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0 0 16px;
        }

        .infra-pillar-tags {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding-top: 14px;
          border-top: 1px solid rgba(28, 28, 28, 0.07);
        }

        .infra-pillar-tag {
          font: 500 12px/1.3 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .infra-pillar-tag:before {
          content: '•';
          color: var(--gold, #B8933F);
        }

        /* Flexible Entry States Architectural Docket */
        .infra-states-block {
          background-color: #FAF9F6;
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-left: 3px solid var(--forest, #183A37);
          padding: clamp(32px, 4vw, 52px) clamp(24px, 4vw, 44px);
          border-radius: 0 3px 3px 0;
        }

        .infra-states-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
          margin-bottom: 28px;
          flex-wrap: wrap;
        }

        .infra-states-heading {
          font: 700 clamp(22px, 2.5vw, 32px)/1.15 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .infra-states-sub {
          font: 600 12px/1.3 'Space Grotesk', sans-serif;
          color: var(--gold, #B8933F);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .infra-states-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        @media (max-width: 900px) {
          .infra-states-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 560px) {
          .infra-states-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }

        .infra-state-item {
          background: #FFFFFF;
          border: 1px solid rgba(28, 28, 28, 0.08);
          padding: 18px 20px;
          border-radius: 2px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .infra-state-item:hover {
          border-color: var(--forest, #183A37);
          transform: translateY(-2px);
        }

        .infra-state-top-line {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .infra-state-num {
          font: 700 11px/1 'Space Grotesk', sans-serif;
          color: var(--gold, #B8933F);
          letter-spacing: 0.06em;
        }

        .infra-state-name {
          font: 700 15px/1.2 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
        }

        .infra-state-desc {
          font-size: 13.5px;
          line-height: 1.45;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }
      `}</style>

      <div className="infra-shell">
        <div className="infra-header">
          <div>
            <p className="infra-eyebrow">01 · Operating Architecture</p>
            <h2 className="infra-title">A repeatable system for company creation.</h2>
          </div>
          <div>
            <p className="infra-lead">
              Great ideas are everywhere and talent is everywhere. Execution remains rare. Ighodalo Labs operates as company-building infrastructure, providing the operational rigor, technical talent, and AI leverage required to take ventures from concept to scale.
            </p>
          </div>
        </div>

        <div className="infra-pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.num} className="infra-pillar-card">
              <div>
                <span className="infra-pillar-num">{pillar.num} Architecture</span>
                <h3 className="infra-pillar-title">{pillar.title}</h3>
                <p className="infra-pillar-body">{pillar.summary}</p>
              </div>

              <div className="infra-pillar-tags" aria-label="Key capabilities">
                {pillar.capabilities.map((cap) => (
                  <span key={cap} className="infra-pillar-tag">
                    {cap}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="infra-states-block">
          <div className="infra-states-top">
            <h3 className="infra-states-heading">We build from wherever the company actually is.</h3>
            <span className="infra-states-sub">Flexible Starting States</span>
          </div>

          <div className="infra-states-grid">
            {entryStates.map((state) => (
              <div key={state.name} className="infra-state-item">
                <div className="infra-state-top-line">
                  <span className="infra-state-num">{state.num}</span>
                  <span className="infra-state-name">{state.name}</span>
                </div>
                <p className="infra-state-desc">{state.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
