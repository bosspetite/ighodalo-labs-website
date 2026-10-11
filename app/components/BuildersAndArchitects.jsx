import Image from 'next/image';
import Link from 'next/link';

export default function BuildersAndArchitects() {
  const disciplines = [
    { code: '01', name: 'Software Architecture & Engineering' },
    { code: '02', name: 'Interface Design & Product Experience' },
    { code: '03', name: 'Data Systems & Operational AI' },
    { code: '04', name: 'Commercial Operations & Distribution' },
    { code: '05', name: 'Risk Modeling & Financial Engineering' },
    { code: '06', name: 'Regulatory & Governance Systems' }
  ];

  return (
    <section className="builders-section" aria-label="The Builders Network and Venture Architects">
      <style>{`
        .builders-section {
          background-color: var(--warm, #F5F4F1);
          color: var(--ink, #1C1C1C);
          padding: clamp(90px, 10vw, 140px) 0;
          border-top: 1px solid rgba(28, 28, 28, 0.08);
          position: relative;
        }

        .builders-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .builders-header-split {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(280px, 1fr);
          gap: clamp(36px, 6vw, 84px);
          align-items: end;
          margin-bottom: clamp(60px, 7vw, 90px);
          padding-bottom: clamp(28px, 4vw, 44px);
          border-bottom: 1.5px solid rgba(28, 28, 28, 0.1);
        }

        @media (max-width: 900px) {
          .builders-header-split {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .builders-kicker {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 16px;
        }

        .builders-title {
          font: 700 clamp(36px, 4.8vw, 68px)/1.02 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: var(--forest, #183A37);
          margin: 0;
          text-wrap: balance;
        }

        .builders-credo-quote {
          font: 600 clamp(18px, 2vw, 24px)/1.35 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0 0 14px;
        }

        .builders-lead {
          font-size: clamp(16px, 1.6vw, 18px);
          line-height: 1.65;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        /* Two-Column Asymmetric Presentation: Left Disciplines, Right Photo */
        .builders-layout-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
          gap: clamp(40px, 6vw, 80px);
          align-items: center;
          margin-bottom: clamp(56px, 6vw, 80px);
        }

        @media (max-width: 900px) {
          .builders-layout-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .builders-disciplines-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .builders-discipline-row {
          background: #FFFFFF;
          border-left: 3px solid var(--gold, #B8933F);
          border-radius: 0 2px 2px 0;
          padding: 18px 24px;
          display: flex;
          align-items: baseline;
          gap: 16px;
          box-shadow: 0 2px 12px rgba(24, 58, 55, 0.03);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .builders-discipline-row:hover {
          transform: translateX(3px);
          box-shadow: 0 4px 20px rgba(24, 58, 55, 0.06);
        }

        .builders-disc-code {
          font: 700 12px/1 'Space Grotesk', sans-serif;
          color: var(--gold, #B8933F);
        }

        .builders-disc-name {
          font: 600 15.5px/1.3 'Space Grotesk', sans-serif;
          color: var(--forest, #183A37);
        }

        .builders-photo-card {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 3px;
          overflow: hidden;
          background-color: var(--forest, #183A37);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
        }

        .builders-photo-img {
          object-fit: cover;
          object-position: center 20%;
          width: 100%;
          height: 100%;
        }

        /* Venture Architect Callout Card */
        .architect-card {
          background-color: #FFFFFF;
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-top: 3px solid var(--forest, #183A37);
          border-radius: 3px;
          padding: clamp(32px, 4vw, 48px);
          display: grid;
          grid-template-columns: minmax(200px, 0.35fr) minmax(0, 1fr) auto;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }

        @media (max-width: 900px) {
          .architect-card {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        .architect-label {
          font: 700 clamp(20px, 2.2vw, 26px)/1.2 'Hanken Grotesk', sans-serif;
          color: var(--forest, #183A37);
          margin: 0;
        }

        .architect-text {
          font-size: 15px;
          line-height: 1.6;
          color: var(--graphite, #3B3F46);
          margin: 0;
        }

        .architect-cta {
          font: 600 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 14px 22px;
          background: #FAF9F6;
          border: 1px solid rgba(28, 28, 28, 0.1);
          border-radius: 2px;
          white-space: nowrap;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .architect-cta:hover {
          background: var(--forest, #183A37);
          color: #FFFFFF;
          border-color: var(--forest, #183A37);
        }
      `}</style>

      <div className="builders-shell">
        <div className="builders-header-split">
          <div>
            <p className="builders-kicker">04 · The People Who Build</p>
            <h2 className="builders-title">Builders stay close to the work.</h2>
          </div>
          <div>
            <p className="builders-credo-quote">
              Value creators share in the value they help create.
            </p>
            <p className="builders-lead">
              A Builder is anyone who materially contributes hands-on to creating, strengthening, operating, or scaling a venture. The term spans software engineering, interface design, product architecture, commercial operations, and data leadership.
            </p>
          </div>
        </div>

        <div className="builders-layout-grid">
          <div className="builders-disciplines-list" aria-label="Core builder disciplines">
            {disciplines.map((d) => (
              <div key={d.code} className="builders-discipline-row">
                <span className="builders-disc-code">{d.code}</span>
                <span className="builders-disc-name">{d.name}</span>
              </div>
            ))}
          </div>

          <figure className="builders-photo-card">
            <Image
              src="/images/next-company-tech-team.jpg"
              alt="African software engineers and technical operators collaborating on systems code in an authentic studio workspace"
              fill
              className="builders-photo-img"
              sizes="(max-width: 900px) 100vw, 600px"
            />
          </figure>
        </div>

        <div className="architect-card">
          <h3 className="architect-label">Venture Architects</h3>
          <p className="architect-text">
            Experienced Builders Network members may be invited to serve as Venture Architects, guiding specific venture pods through complex technical decisions, operational bottlenecks, and milestone reviews.
          </p>
          <Link className="architect-cta" href="/apply/start?path=builder">
            Join Network <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
