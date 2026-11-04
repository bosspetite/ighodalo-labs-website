import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';
import { FOUNDERS_BUFFET } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Events',
  description:
    'The Founders Buffet, Saturday 7 November 2026 in Ibadan. Ten founders pitch live to a room of partners, builders and operators. Real food. Honest feedback.',
  path: '/events'
});

const E = FOUNDERS_BUFFET;

export default function Events() {
  return (
    <main id="main" className="events-page">
      <PageIntro eyebrow="Events" title="Where the room matters as much as the room's agenda.">
        <p className="ev-intro-lead">
          Company building is a contact sport. We bring founders, builders and partners together in the same room.
        </p>
      </PageIntro>

      {/* Main Event Showcase: Exactly Matching the Graphic Flyer Design */}
      <section className="fb-showcase-section" aria-label="The Founders Buffet Showcase">
        <style>{`
          .events-page .page-lead p.ev-intro-lead,
          .events-page .ev-intro-lead {
            font-size: clamp(14px, 1.15vw, 16.5px) !important;
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.75);
            max-width: 580px;
            margin-top: 20px;
          }

          .fb-showcase-section {
            background-color: #F5F4F1;
            padding: clamp(36px, 5vw, 84px) 0 clamp(54px, 7vw, 100px);
            border-bottom: 1px solid rgba(24, 58, 55, 0.1);
          }

          .fb-shell {
            width: min(1200px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
          }

          /* Mobile-Only Flyer View: Exact Graphic Display */
          .fb-flyer-mobile-view {
            display: none;
            margin-bottom: 32px;
          }

          .fb-mobile-flyer-wrap {
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 8px 28px rgba(24, 58, 55, 0.08);
            background: #FFFFFF;
          }

          .fb-mobile-flyer-img {
            width: 100%;
            height: auto;
            display: block;
            object-fit: cover;
          }

          /* Desktop Flyer Card View */
          .fb-flyer-desktop-view {
            display: block;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 8px;
            padding: clamp(32px, 4.5vw, 52px);
            box-shadow: 0 12px 36px rgba(24, 58, 55, 0.05);
            margin-bottom: 48px;
          }

          /* Breakpoint: On mobile screens (<= 768px), show the exact graphic image */
          @media (max-width: 768px) {
            .fb-flyer-mobile-view {
              display: block;
            }
            .fb-flyer-desktop-view {
              display: none;
            }
          }

          /* Top Bar of Flyer: Brand Mark & Date */
          .fb-flyer-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: clamp(20px, 3vw, 36px);
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
            margin-bottom: clamp(24px, 3.5vw, 42px);
          }

          .fb-brand-tag {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
          }

          .fb-brand-logo {
            height: 26px;
            width: auto;
          }

          .fb-date-stamp {
            font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.22em;
            color: #183A37;
          }

          /* Flyer Main Grid */
          .fb-flyer-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.95fr);
            gap: clamp(32px, 5vw, 60px);
            align-items: center;
          }

          .fb-flyer-title {
            margin: 0 0 10px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(44px, 5.8vw, 76px);
            font-weight: 800;
            line-height: 0.98;
            letter-spacing: -0.04em;
            color: #183A37;
          }

          .fb-flyer-gold {
            display: block;
            color: #B8933F;
            font-style: italic;
            font-weight: 600;
            letter-spacing: -0.02em;
          }

          .fb-flyer-sub {
            margin: 0 0 28px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(21px, 2.6vw, 30px);
            font-weight: 600;
            font-style: italic;
            color: #7A5F1E;
            letter-spacing: -0.015em;
          }

          /* The Dark Forest Green When/Where Badge */
          .fb-card-when-where {
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #183A37;
            color: #F5F4F1;
            border-radius: 6px;
            padding: 20px 24px;
            gap: 20px;
            margin-bottom: 24px;
            box-shadow: 0 6px 18px rgba(24, 58, 55, 0.16);
          }

          .fb-when-col, .fb-where-col {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .fb-when-col {
            border-right: 1px solid rgba(245, 244, 241, 0.15);
            padding-right: 16px;
          }

          .fb-badge-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .fb-badge-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.25;
            color: #FFFFFF;
          }

          .fb-badge-sub {
            font-size: 13px;
            line-height: 1.4;
            color: rgba(245, 244, 241, 0.75);
          }

          .fb-flyer-tagline {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.55;
            color: #3B4A48;
            font-weight: 500;
          }

          /* Flyer Photo Wrap */
          .fb-flyer-photo-wrap {
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(24, 58, 55, 0.12);
            background: #EDEBE6;
          }

          .fb-flyer-photo {
            width: 100%;
            height: auto;
            display: block;
            object-fit: cover;
          }

          /* Coming After: Unified Narrative & Logistics */
          .fb-after-section {
            display: flex;
            flex-direction: column;
            gap: 32px;
          }

          .fb-narrative-copy {
            margin: 0;
            font-size: clamp(16px, 1.8vw, 18.5px);
            line-height: 1.7;
            color: #183A37;
            font-weight: 500;
            max-width: 960px;
          }

          /* 4 Logistics Columns */
          .fb-logistics-strip {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 18px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            padding: 24px clamp(18px, 3vw, 30px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          }

          @media (max-width: 900px) {
            .fb-logistics-strip {
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
            }
          }

          @media (max-width: 520px) {
            .fb-logistics-strip {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }

          .fb-log-item {
            display: flex;
            flex-direction: column;
            gap: 5px;
          }

          .fb-log-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .fb-log-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.25;
            color: #183A37;
          }

          .fb-log-sub {
            font-size: 13px;
            line-height: 1.45;
            color: #5A6966;
          }

          /* Action Buttons */
          .fb-action-row {
            display: flex;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-top: 4px;
          }

          .fb-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 54px;
            padding: 16px 42px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #C9A54E;
            border-radius: 4px;
            font: 800 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          @media (max-width: 480px) {
            .fb-btn-primary {
              width: 100%;
            }
          }

          .fb-btn-primary:hover {
            background: #183A37;
            color: #F5F4F1;
            border-color: #183A37;
            transform: translateY(-2px);
          }

          .fb-btn-primary .btn-arrow {
            font-size: 16px;
            transition: transform 200ms ease;
          }

          .fb-btn-primary:hover .btn-arrow {
            transform: translate(3px, -3px);
          }

          .fb-link-partner {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 13.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: #183A37;
            text-decoration: none;
            border-bottom: 1px solid rgba(24, 58, 55, 0.35);
            padding-bottom: 3px;
            transition: all 200ms ease;
          }

          .fb-link-partner:hover {
            color: #7A5F1E;
            border-color: #7A5F1E;
          }
        `}</style>

        <div className="fb-shell">
          {/* Mobile-Only Flyer View: Exact Graphic Display */}
          <div className="fb-flyer-mobile-view">
            <div className="fb-mobile-flyer-wrap">
              <Image
                src="/images/events/founders-buffet-mobile-flyer.jpg"
                alt="The Founders Buffet: A Demo Night in the Lions' Den in Ibadan on Saturday 7 November 2026"
                width={1024}
                height={830}
                className="fb-mobile-flyer-img"
                priority
              />
            </div>
          </div>

          {/* Desktop Flyer Card View */}
          <div className="fb-flyer-desktop-view">
            <div className="fb-flyer-topbar">
              <span className="fb-brand-tag">
                <img
                  src="/logo-forest.png"
                  alt="Ighodalo Labs"
                  className="fb-brand-logo"
                  width="168"
                  height="28"
                />
              </span>
              <span className="fb-date-stamp">7 · 11 · 26</span>
            </div>

            <div className="fb-flyer-grid">
              <div className="fb-flyer-copy">
                <h1 className="fb-flyer-title">
                  The<br />
                  Founders<br />
                  <span className="fb-flyer-gold">Buffet</span>
                </h1>
                <p className="fb-flyer-sub">{E.subtitle}</p>

                <div className="fb-card-when-where">
                  <div className="fb-when-col">
                    <span className="fb-badge-label">WHEN</span>
                    <span className="fb-badge-val">{E.date}</span>
                    <span className="fb-badge-sub">{E.time}</span>
                  </div>
                  <div className="fb-where-col">
                    <span className="fb-badge-label">WHERE</span>
                    <span className="fb-badge-val">{E.city}</span>
                    <span className="fb-badge-sub">{E.venueNote}</span>
                  </div>
                </div>

                <p className="fb-flyer-tagline">{E.tagline}</p>
              </div>

              <div className="fb-flyer-photo-wrap">
                <Image
                  src="/images/events/buffet-founders-serving.jpg"
                  alt="Founders serving hot meals at The Founders Buffet in Ibadan"
                  width={519}
                  height={530}
                  className="fb-flyer-photo"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Section 2: Narrative & Logistics Coming Immediately After */}
          <div className="fb-after-section">
            <p className="fb-narrative-copy">
              A private demo night in Ibadan, hosted by Ighodalo Labs. Ten founders show what they have built. A panel gives honest, practical feedback in front of the room. Real connections happen over food, with a generous hot buffet dinner served at circular banquet tables throughout the pitches so conversation flows naturally between founders and operators. Everyone shares a good meal at the tables. The night belongs to the founders.
            </p>

            <div className="fb-logistics-strip">
              <div className="fb-log-item">
                <span className="fb-log-label">Date & Time</span>
                <span className="fb-log-val">{E.date}</span>
                <span className="fb-log-sub">{E.time}</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Location</span>
                <span className="fb-log-val">{E.city}</span>
                <span className="fb-log-sub">{E.venueNote}</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Format</span>
                <span className="fb-log-val">10 Live Pitches</span>
                <span className="fb-log-sub">5m demo + 7m unvarnished critique</span>
              </div>
              <div className="fb-log-item">
                <span className="fb-log-label">Capacity</span>
                <span className="fb-log-val">80 Seats Maximum</span>
                <span className="fb-log-sub">Strictly enforced for guest intimacy</span>
              </div>
            </div>

            <div className="fb-action-row">
              <a
                href={E.lumaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fb-btn-primary"
              >
                <span>Register</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <Link href="/contact?topic=partner" className="fb-link-partner">
                <span>Partner or panellist enquiries</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pure Partner Showcase Strip: Spread Out & Enhanced */}
      <section className="ev-pure-partner-section" aria-label="Ecosystem Partners">
        <style>{`
          .ev-pure-partner-section {
            background-color: #FFFFFF;
            padding: clamp(48px, 6vw, 88px) 0;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .ev-pure-partner-shell {
            width: min(1280px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .ev-pure-partner-img {
            width: 100%;
            max-width: 1220px;
            height: auto;
            object-fit: contain;
          }
        `}</style>

        <div className="ev-pure-partner-shell">
          <Image
            src="/images/events/partners-strip.png"
            alt="Official Partners of The Founders Buffet: VestedWorld, LAVA, Resilience17, Odu'a Investment Company, nesta, izili, L.E.G.I.T Innovation Hub, StepUp Summit, Ibadan Tech Expo, Innovation & Scale Forum 26, SLA, Oyo Talent Tribe"
            width={1988}
            height={328}
            className="ev-pure-partner-img"
            priority
          />
        </div>
      </section>

      {/* Centered Closing CTA: Clean & Popping without Radial Blur Shadows */}
      <section className="ev-centered-closing-section" aria-label="Register for The Founders Buffet">
        <style>{`
          .ev-centered-closing-section {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(64px, 8vw, 120px) 0;
            text-align: center;
            position: relative;
            border-top: 1px solid rgba(184, 147, 63, 0.25);
          }

          .ev-closing-content {
            width: min(840px, calc(100% - clamp(24px, 5vw, 64px)));
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }

          .ev-closing-eyebrow {
            margin: 0;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-closing-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(32px, 4.4vw, 56px);
            font-weight: 700;
            line-height: 1.1;
            color: #FFFFFF;
            letter-spacing: -0.03em;
            text-wrap: balance;
          }

          .ev-closing-body {
            margin: 0 0 12px;
            font-size: clamp(16px, 1.3vw, 18.5px);
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.88);
            max-width: 620px;
          }

          .ev-closing-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-top: 10px;
          }

          /* Clean, High-Contrast Popping Register Button */
          .ev-pop-register-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 56px;
            padding: 18px 50px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #C9A54E;
            border-radius: 4px;
            font: 800 15px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          @media (max-width: 480px) {
            .ev-pop-register-btn {
              width: 100%;
            }
          }

          .ev-pop-register-btn:hover {
            background: #FFFFFF;
            color: #102C2B;
            border-color: #FFFFFF;
            transform: translateY(-2px);
          }

          .ev-pop-register-btn .pop-arrow {
            font-size: 17px;
            transition: transform 200ms ease;
          }

          .ev-pop-register-btn:hover .pop-arrow {
            transform: translate(3px, -3px);
          }

          .ev-closing-secondary-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.85);
            text-decoration: none;
            border-bottom: 1px solid rgba(184, 147, 63, 0.5);
            padding-bottom: 4px;
            transition: all 200ms ease;
          }

          .ev-closing-secondary-link:hover {
            color: #C9A54E;
            border-color: #C9A54E;
          }
        `}</style>

        <div className="ev-closing-content">
          <p className="ev-closing-eyebrow">The Founders Buffet</p>
          <h2 className="ev-closing-title">Ready to be in the room?</h2>
          <p className="ev-closing-body">
            Reserve your seat for Saturday 7 November 2026 in Ibadan. Attendance is capped strictly at 80 founders, partners and builders.
          </p>

          <div className="ev-closing-actions">
            <a
              href={E.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-pop-register-btn"
            >
              <span>Register</span>
              <span className="pop-arrow" aria-hidden="true">↗</span>
            </a>
            <Link href="/contact?topic=partner" className="ev-closing-secondary-link">
              <span>Partner or sponsor enquiries</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
