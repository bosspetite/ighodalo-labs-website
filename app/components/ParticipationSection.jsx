import Link from 'next/link';

export default function ParticipationSection() {
  const pathways = [
    {
      role: 'Founders & Venture Leads',
      status: 'Intake opens January 2027',
      statusType: 'prelaunch',
      heading: 'Register as a founder',
      summary: 'For founders, domain experts, and commercial leaders building an African company. Register your interest for our January 2027 venture intake.',
      href: '/apply/start?path=founder',
      cta: 'Register interest'
    },
    {
      role: 'Hands-on Builders',
      status: 'Rolling intake',
      statusType: 'open',
      heading: 'Join the Builders Network',
      summary: 'For engineers, interface designers, product architects, data leads, and operators who want to build real ventures alongside aligned peers.',
      href: '/apply/start?path=builder',
      cta: 'Join the Builders Network'
    },
    {
      role: 'Institutions & Ecosystems',
      status: 'Strategic collaboration',
      statusType: 'partner',
      heading: 'Partner with the Studio',
      summary: 'For talent ecosystems, domain specialist networks, and co-building partners seeking structured collaboration with the Studio.',
      href: '/apply/start?path=community',
      cta: 'Partner with us'
    }
  ];

  return (
    <section className="participation-section" aria-label="Participation pathways and venture intake">
      <style>{`
        .participation-section {
          background-color: var(--forest, #183A37);
          color: var(--warm, #F5F4F1);
          padding: clamp(90px, 11vw, 150px) 0 clamp(80px, 10vw, 130px);
          position: relative;
          border-top: 1px solid rgba(245, 244, 241, 0.1);
        }

        .participation-shell {
          max-width: var(--shell, 1280px);
          margin: 0 auto;
          padding: 0 clamp(20px, 4vw, 48px);
          box-sizing: border-box;
        }

        .participation-header {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(280px, 1fr);
          gap: clamp(36px, 6vw, 84px);
          align-items: end;
          margin-bottom: clamp(60px, 7vw, 90px);
          padding-bottom: clamp(28px, 4vw, 44px);
          border-bottom: 1px solid rgba(245, 244, 241, 0.12);
        }

        @media (max-width: 900px) {
          .participation-header {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        .participation-kicker {
          font: 600 11px/1.2 'Space Grotesk', sans-serif;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gold, #B8933F);
          margin: 0 0 16px;
        }

        .participation-title {
          font: 700 clamp(36px, 4.8vw, 68px)/1.02 'Hanken Grotesk', sans-serif;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0;
          text-wrap: balance;
        }

        .participation-lead {
          font-size: clamp(17px, 1.7vw, 20px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0;
        }

        /* 3-Column Path Doorways */
        .participation-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(24px, 3vw, 36px);
        }

        @media (max-width: 960px) {
          .participation-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .pathway-card {
          background-color: rgba(14, 34, 32, 0.7);
          border: 1px solid rgba(245, 244, 241, 0.12);
          border-top: 3px solid var(--gold, #B8933F);
          border-radius: 3px;
          padding: clamp(32px, 3.5vw, 44px) clamp(24px, 2.5vw, 32px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }

        .pathway-card:hover {
          transform: translateY(-2px);
          background-color: rgba(14, 34, 32, 0.95);
          border-color: rgba(245, 244, 241, 0.28);
        }

        .pathway-top {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .pathway-status {
          font: 600 11.5px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 2px;
          width: fit-content;
        }

        .pathway-status.prelaunch {
          background: rgba(184, 147, 63, 0.18);
          color: #E6CE94;
          border: 1px solid rgba(184, 147, 63, 0.35);
        }

        .pathway-status.open {
          background: rgba(245, 244, 241, 0.12);
          color: #FFFFFF;
          border: 1px solid rgba(245, 244, 241, 0.2);
        }

        .pathway-status.partner {
          background: rgba(245, 244, 241, 0.08);
          color: rgba(245, 244, 241, 0.8);
          border: 1px solid rgba(245, 244, 241, 0.15);
        }

        .pathway-heading {
          font: 700 clamp(22px, 2.2vw, 28px)/1.15 'Hanken Grotesk', sans-serif;
          color: #FFFFFF;
          margin: 0;
        }

        .pathway-summary {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.75);
          margin: 0;
        }

        .pathway-btn {
          font: 600 13px/1 'Space Grotesk', sans-serif;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--forest, #183A37);
          background-color: var(--warm, #F5F4F1);
          text-decoration: none;
          padding: 14px 22px;
          border-radius: 2px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s ease, transform 0.15s ease;
          width: 100%;
          box-sizing: border-box;
        }

        .pathway-btn:hover {
          background-color: #FFFFFF;
          transform: translateY(-1px);
        }
      `}</style>

      <div className="participation-shell">
        <div className="participation-header">
          <div>
            <p className="participation-kicker">06 · Clear Participation Paths</p>
            <h2 className="participation-title">Build with Ighodalo Labs.</h2>
          </div>
          <div>
            <p className="participation-lead">
              We work with founders, builders, and institutions through dedicated pathways. Choose the route aligned with how you build.
            </p>
          </div>
        </div>

        <div className="participation-grid">
          {pathways.map((p) => (
            <article key={p.role} className="pathway-card">
              <div className="pathway-top">
                <span className={`pathway-status ${p.statusType}`}>
                  {p.status}
                </span>
                <h3 className="pathway-heading">{p.heading}</h3>
                <p className="pathway-summary">{p.summary}</p>
              </div>

              <Link className="pathway-btn" href={p.href}>
                {p.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
