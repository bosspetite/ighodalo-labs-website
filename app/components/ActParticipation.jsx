'use client';

import Link from 'next/link';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

export default function ActParticipation() {
  const intakeMode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[intakeMode];
  return (
    <section className="participation-experience">
      <style>{`
        .participation-experience {
          position: relative;
          background: #0F2725;
          color: #F5F4F1;
          padding: 110px 0 130px;
          border-bottom: 1px solid rgba(184, 147, 63, 0.25);
          overflow: hidden;
        }

        /* Gold Thread Final Resolution Conduit */
        .resolution-conduit {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .conduit-line {
          width: 2px;
          height: 60px;
          background: linear-gradient(180deg, #B8933F, #CDAA5C);
          box-shadow: 0 0 10px #B8933F;
        }

        .conduit-node {
          width: 10px;
          height: 10px;
          background: #B8933F;
          border-radius: 50%;
          box-shadow: 0 0 14px #B8933F;
        }

        .participation-container {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* Section Header */
        .participation-header {
          text-align: center;
          max-width: 820px;
          margin: 40px auto 64px;
        }

        .participation-tag {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #B8933F;
          margin-bottom: 14px;
          display: inline-block;
        }

        .participation-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(34px, 4.8vw, 64px);
          line-height: 1.04;
          letter-spacing: -0.04em;
          font-weight: 800;
          color: #F5F4F1;
          margin: 0 0 18px;
        }

        .participation-lead {
          font-size: clamp(16px, 1.2vw, 19px);
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.85);
          margin: 0 auto;
        }

        /* Three Doorways Grid */
        .doorways-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          align-items: stretch;
        }

        .doorway-card {
          background: #183A37;
          border: 1px solid rgba(184, 147, 63, 0.3);
          padding: 36px 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
        }

        .doorway-card:hover {
          border-color: #B8933F;
          transform: translateY(-4px);
          box-shadow: 0 30px 70px rgba(184, 147, 63, 0.15);
        }

        .doorway-top {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .doorway-code {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          color: #B8933F;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .doorway-heading {
          font-family: var(--font-display, inherit);
          font-size: 24px;
          font-weight: 700;
          color: #F5F4F1;
          margin: 0;
          line-height: 1.15;
        }

        .doorway-desc {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(245, 244, 241, 0.82);
          margin: 0;
        }

        .doorway-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          color: rgba(245, 244, 241, 0.7);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-top: 4px;
        }

        .doorway-status-dot {
          width: 5px;
          height: 5px;
          background: #B8933F;
          border-radius: 50%;
        }

        .doorway-action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          transition: all 0.2s ease;
        }

        .btn-gold-card {
          background: #B8933F;
          color: #121817;
          border: 1px solid #B8933F;
        }

        .btn-gold-card:hover {
          background: #CDAA5C;
          border-color: #CDAA5C;
        }

        .btn-outline-card {
          background: rgba(15, 39, 37, 0.7);
          color: #F5F4F1;
          border: 1px solid rgba(245, 244, 241, 0.3);
        }

        .btn-outline-card:hover {
          border-color: #B8933F;
          color: #B8933F;
          background: rgba(184, 147, 63, 0.1);
        }

        @media (max-width: 960px) {
          .doorways-grid {
            grid-template-columns: 1fr;
            max-width: 540px;
            margin: 0 auto;
          }
        }
      `}</style>

      {/* Gold Thread Resolution */}
      <div className="resolution-conduit" aria-hidden="true">
        <div className="conduit-line" />
        <div className="conduit-node" />
      </div>

      <div className="participation-container">
        <div className="participation-header">
          <span className="participation-tag">Structured Entry</span>
          <h2 className="participation-title">Come build with us.</h2>
          <p className="participation-lead">
            Whether you bring domain conviction as a founder, engineering mastery as a builder,
            or institutional assets as a strategic partner, there is a clear pathway forward.
          </p>
        </div>

        <div className="doorways-grid">
          {/* Pathway 1: Founders */}
          <div className="doorway-card">
            <div className="doorway-top">
              <span className="doorway-code">01 / FOR FOUNDERS</span>
              <h3 className="doorway-heading">Founder &amp; Venture Lead</h3>
              <p className="doorway-desc">
                Partner with Ighodalo Labs from raw conviction to validated enterprise.
                We co-build alongside you with capital, engineering pods, and operational backing.
              </p>
              <div className="doorway-status-badge">
                <span className="doorway-status-dot" />
                <span>{modeCopy?.founderStatusLabel || 'Opens January 2027'}</span>
              </div>
            </div>

            <Link href="/apply/start?path=founder" className="doorway-action-btn btn-gold-card">
              <span>{modeCopy?.founderCTA || 'Register as a founder'}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Pathway 2: Builders */}
          <div className="doorway-card">
            <div className="doorway-top">
              <span className="doorway-code">02 / FOR BUILDERS</span>
              <h3 className="doorway-heading">Join the Builders Network.</h3>
              <p className="doorway-desc">
                Bring hands-on capability in product, engineering, design, AI, data, growth, operations, finance, legal, research or sales. When a venture needs what you bring, we may invite you into its Venture Pod. Experienced builders may be invited to serve as Venture Architects. Builders who make a meaningful contribution can earn equity in the ventures they help build.
              </p>
              <p className="doorway-desc" style={{ fontSize: '13px', opacity: 0.85, marginTop: '8px' }}>
                We review your capability and availability for relevant ventures. Joining is not employment and does not guarantee work.
              </p>
              <div className="doorway-status-badge">
                <span className="doorway-status-dot" />
                <span>Rolling Intake</span>
              </div>
            </div>

            <Link href="/apply/start?path=builder" className="doorway-action-btn btn-outline-card">
              <span>Join the Builders Network</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Pathway 3: Institutions */}
          <div className="doorway-card">
            <div className="doorway-top">
              <span className="doorway-code">03 / FOR INSTITUTIONS</span>
              <h3 className="doorway-heading">Partner with Ighodalo Labs.</h3>
              <p className="doorway-desc">
                Banks, companies, foundations and ecosystem organisations can partner with us through an annual sponsorship of the Studio. It strengthens our capacity to build companies. It is not an equity investment and does not buy venture outcomes.
              </p>
              <p className="doorway-desc" style={{ fontSize: '13px', opacity: 0.85, marginTop: '8px' }}>
                Tell us about your organisation and we will share how partnering with us works.
              </p>
              <div className="doorway-status-badge">
                <span className="doorway-status-dot" />
                <span>Annual Sponsorship</span>
              </div>
            </div>

            <Link href="/contact?topic=partner" className="doorway-action-btn btn-outline-card">
              <span>Partner with us</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
