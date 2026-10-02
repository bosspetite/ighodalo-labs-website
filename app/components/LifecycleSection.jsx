import Image from 'next/image';

export default function LifecycleSection() {
  const stages = [
    {
      num: '01',
      name: 'Prospect',
      kicker: 'Thesis & Market Validation',
      summary: 'We evaluate domain conviction, market opening, customer reality, and commercial viability before dedicating studio resources.',
      deliverables: ['Venture hypothesis mapping', 'Customer signal verification', 'Initial unit economics model']
    },
    {
      num: '02',
      name: 'Explore',
      kicker: 'Rapid Feasibility & Prototype',
      summary: 'We build rapid prototypes, test core operational mechanics with AI acceleration, and verify customer engagement in the field.',
      deliverables: ['Functional prototype testing', 'System architecture blueprint', 'Risk and regulatory analysis']
    },
    {
      num: '03',
      name: 'Build',
      kicker: 'Venture Pod Deployment',
      summary: 'We assemble a dedicated Venture Pod alongside the founder, shipping the first production release into active customer usage.',
      deliverables: ['Production software release', 'Operational team onboarding', 'Live customer transaction flow']
    },
    {
      num: '04',
      name: 'Scale',
      kicker: 'Operational Independence',
      summary: 'We harden operational infrastructure, establish long-term governance, and support milestone funding where evidence justifies it.',
      deliverables: ['Institutional governance systems', 'Commercial growth acceleration', 'Milestone capital alignment']
    }
  ];

  return (
    <section className="lifecycle-section" aria-label="Venture development lifecycle">
      <style>{`
        .lifecycle-section {
          background-color: #FFFFFF;
          color: var(--ink, #1C1C1C);
          padding: clamp(90px, 10vw, 140px) 0;
          border-top: 1px solid rgba(28, 28, 28, 0.08);
          position: relative;
        }

        .lifecycle-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .lifecycle-split {
          display: grid;
          grid-template-columns: minmax(320px, 0.85fr) minmax(0, 1.15fr);
          gap: clamp(48px, 7vw, 96px);
          align-items: start;
        }

        @media (max-width: 900px) {
          .lifecycle-split {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }

        /* Sticky Left Column with QClay Bold Art Direction */
        .lifecycle-sticky-col {
          position: sticky;
          top: 96px;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        @media (max-width: 900px) {
          .lifecycle-sticky-col {
            position: static;
          }
        }

        .lifecycle-eyebrow {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0;
        }

        .lifecycle-title {
          font: 700 clamp(36px, 4.4vw, 56px)/1.04 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.035em;
          color: var(--forest, #183A37);
          margin: 0;
          text-wrap: balance;
        }

        .lifecycle-motto-callout {
          background: #FAF9F6;
          border-left: 3px solid var(--gold, #B8933F);
          padding: 18px 22px;
          border-radius: 0 3px 3px 0;
        }

        .lifecycle-motto-label {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin-bottom: 6px;
        }

        .lifecycle-motto-text {
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Evidence Review Industrial Badge */
        .evidence-gate-box {
          background-color: var(--forest, #183A37);
          color: var(--warm, #F5F4F1);
          padding: 26px 28px;
          border-radius: 3px;
          border-left: 3px solid var(--gold, #B8933F);
          box-shadow: 0 8px 30px rgba(24, 58, 55, 0.12);
        }

        .evidence-gate-title {
          font: 600 12px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 10px;
        }

        .evidence-gate-desc {
          font-size: 14px;
          line-height: 1.55;
          color: rgba(245, 244, 241, 0.88);
          margin: 0 0 18px;
        }

        .evidence-chips {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .evidence-chip {
          font: 700 11px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.12em;
          padding: 7px 14px;
          background: rgba(245, 244, 241, 0.12);
          border: 1px solid rgba(245, 244, 241, 0.22);
          border-radius: 2px;
          color: #FFFFFF;
        }

        /* Right Column Narrative Stream */
        .lifecycle-stream {
          display: flex;
          flex-direction: column;
          gap: clamp(36px, 5vw, 54px);
        }

        .lifecycle-stage-card {
          border-top: 2.5px solid var(--forest, #183A37);
          padding-top: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .lifecycle-stage-meta {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
        }

        .lifecycle-stage-num {
          font: 700 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.14em;
          color: var(--gold, #B8933F);
        }

        .lifecycle-stage-kicker {
          font: 600 12px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--graphite, #3B3F46);
        }

        .lifecycle-stage-name {
          font: 700 clamp(30px, 3.4vw, 42px)/1.08 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.025em;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .lifecycle-stage-summary {
          font-size: clamp(16px, 1.6vw, 18px);
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .lifecycle-deliverables-list {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 8px;
        }

        .lifecycle-deliverable-item {
          font: 600 12px/1.3 'Space Grotesk', sans-serif;
          padding: 6px 14px;
          background: #FAF9F6;
          border: 1px solid rgba(28, 28, 28, 0.09);
          border-radius: 2px;
          color: var(--forest, #183A37);
        }

        /* Documentary Image Insert */
        .lifecycle-photo-plate {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 3px;
          overflow: hidden;
          background: #183A37;
          margin-top: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
        }

        .lifecycle-photo-img {
          object-fit: cover;
          object-position: center 25%;
          width: 100%;
          height: 100%;
        }
      `}</style>

      <div className="lifecycle-shell">
        <div className="lifecycle-split">
          {/* LEFT: Sticky Orientation & Evidence Authority */}
          <div className="lifecycle-sticky-col">
            <div>
              <p className="lifecycle-eyebrow">02 · The Venture Lifecycle</p>
              <h2 className="lifecycle-title">From initial thesis to enduring company.</h2>
            </div>

            <div className="lifecycle-motto-callout">
              <div className="lifecycle-motto-label">Brand Line &amp; Operating Motto</div>
              <p className="lifecycle-motto-text">
                Build. Ship. Scale. serves as our operational motto, while our institutional lifecycle progresses through four rigorous phases.
              </p>
            </div>

            <div className="evidence-gate-box">
              <p className="evidence-gate-title">Evidence Review Gates</p>
              <p className="evidence-gate-desc">
                Evidence decides whether a venture continues. At every milestone review, the Studio makes one of three disciplined decisions:
              </p>
              <div className="evidence-chips">
                <span className="evidence-chip">SHIP</span>
                <span className="evidence-chip">KILL</span>
                <span className="evidence-chip">ITERATE</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Continuous Narrative Stream */}
          <div className="lifecycle-stream">
            {stages.map((stage, idx) => (
              <article key={stage.num} className="lifecycle-stage-card">
                <div className="lifecycle-stage-meta">
                  <span className="lifecycle-stage-num">{stage.num} Stage</span>
                  <span className="lifecycle-stage-kicker">{stage.kicker}</span>
                </div>

                <h3 className="lifecycle-stage-name">{stage.name}</h3>
                <p className="lifecycle-stage-summary">{stage.summary}</p>

                <div className="lifecycle-deliverables-list" aria-label="Key phase milestones">
                  {stage.deliverables.map((item) => (
                    <span key={item} className="lifecycle-deliverable-item">
                      ✓ {item}
                    </span>
                  ))}
                </div>

                {idx === 1 && (
                  <figure className="lifecycle-photo-plate">
                    <Image
                      src="/images/lagos-strategy-final.jpg"
                      alt="African professionals evaluating strategic architecture in a focused venture session"
                      fill
                      className="lifecycle-photo-img"
                      sizes="(max-width: 900px) 100vw, 600px"
                    />
                  </figure>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
