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
        <p>
          Company building is a contact sport. We run events so founders, builders and partners are in the
          same place at the same time, which is the one thing the ecosystem is usually missing.
        </p>
      </PageIntro>

      {/* Main Event Showcase: Dark Forest & Gold Stage */}
      <section className="ev-hero-dark-stage" aria-label="The Founders Buffet Overview">
        <style>{`
          .ev-hero-dark-stage {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(56px, 7vw, 92px) 0 clamp(64px, 8vw, 100px);
            position: relative;
            overflow: hidden;
            border-bottom: 1px solid rgba(184, 147, 63, 0.28);
          }

          /* Ambient Gold & Forest Glow */
          .ev-hero-dark-stage::before {
            content: '';
            position: absolute;
            top: -120px;
            right: -100px;
            width: clamp(340px, 45vw, 650px);
            height: clamp(340px, 45vw, 650px);
            background: radial-gradient(circle, rgba(184, 147, 63, 0.18) 0%, transparent 68%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-hero-dark-stage::after {
            content: '';
            position: absolute;
            bottom: -140px;
            left: -100px;
            width: clamp(300px, 40vw, 550px);
            height: clamp(300px, 40vw, 550px);
            background: radial-gradient(circle, rgba(33, 73, 69, 0.4) 0%, transparent 70%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-hero-shell {
            width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .ev-top-indicators {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
            margin-bottom: 24px;
          }

          .ev-live-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 7px 16px;
            background: rgba(184, 147, 63, 0.18);
            border: 1px solid rgba(184, 147, 63, 0.5);
            border-radius: 999px;
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.13em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-pulse-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #B8933F;
            box-shadow: 0 0 10px #B8933F;
            animation: evPulse 2s infinite ease-in-out;
          }

          @keyframes evPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.85); }
          }

          .ev-date-chip {
            font: 600 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.75);
            text-transform: uppercase;
          }

          /* Two-Column Split Layout */
          .ev-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.95fr);
            gap: clamp(36px, 5vw, 68px);
            align-items: center;
          }

          @media (max-width: 960px) {
            .ev-hero-grid {
              grid-template-columns: 1fr;
              gap: 40px;
            }
          }

          .ev-hero-headline {
            margin: 0 0 8px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(40px, 5.2vw, 68px);
            font-weight: 700;
            line-height: 1.05;
            letter-spacing: -0.035em;
            color: #FFFFFF;
          }

          .ev-hero-headline em {
            font-style: italic;
            color: #C9A54E;
            font-weight: 600;
          }

          .ev-hero-sub {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.4vw, 28px);
            font-weight: 600;
            font-style: italic;
            color: #E5C378;
            margin: 0 0 20px;
            letter-spacing: -0.015em;
          }

          .ev-hero-summary {
            font-size: clamp(16px, 1.8vw, 18px);
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.88);
            margin: 0 0 16px;
            max-width: 620px;
          }

          .ev-hero-feast-note {
            font-size: 15.5px;
            line-height: 1.6;
            color: #E5C378;
            margin: 0 0 28px;
            max-width: 620px;
            padding: 14px 18px;
            background: rgba(24, 58, 55, 0.55);
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
          }

          /* Dark Mode Logistics Strip */
          .ev-dark-meta-strip {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
            padding: 20px 24px;
            background: rgba(24, 58, 55, 0.6);
            border: 1px solid rgba(184, 147, 63, 0.28);
            border-left: 4px solid #B8933F;
            border-radius: 4px;
            margin-bottom: 30px;
            backdrop-filter: blur(8px);
          }

          @media (max-width: 540px) {
            .ev-dark-meta-strip {
              grid-template-columns: 1fr;
              gap: 14px;
            }
          }

          .ev-dark-meta-item {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .ev-dark-meta-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-dark-meta-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.25;
            color: #FFFFFF;
          }

          .ev-dark-meta-note {
            font-size: 12.5px;
            line-height: 1.4;
            color: rgba(245, 244, 241, 0.7);
          }

          /* Action Bar */
          .ev-action-bar {
            display: flex;
            align-items: center;
            gap: 22px;
            flex-wrap: wrap;
          }

          .ev-hero-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 54px;
            padding: 16px 42px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 3px;
            font: 700 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 6px 24px rgba(184, 147, 63, 0.45);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-hero-btn-primary:hover {
            background: #FFFFFF;
            color: #102C2B;
            border-color: #FFFFFF;
            box-shadow: 0 8px 30px rgba(255, 255, 255, 0.35);
            transform: translateY(-2px);
          }

          .ev-hero-btn-primary .btn-arrow {
            font-size: 16px;
            transition: transform 200ms ease;
          }

          .ev-hero-btn-primary:hover .btn-arrow {
            transform: translate(3px, -3px);
          }

          .ev-hero-text-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: rgba(245, 244, 241, 0.85);
            text-decoration: none;
            border-bottom: 1px solid rgba(184, 147, 63, 0.5);
            padding-bottom: 3px;
            transition: all 200ms ease;
          }

          .ev-hero-text-link:hover {
            color: #C9A54E;
            border-color: #C9A54E;
          }

          /* Clean Buffet Photo Card */
          .ev-clean-photo-card {
            border: 1px solid rgba(184, 147, 63, 0.35);
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 16px 44px rgba(0, 0, 0, 0.4);
            background: #0D2220;
          }

          .ev-clean-photo-card .ev-clean-img {
            object-fit: cover;
            width: 100%;
            height: auto;
            display: block;
            transition: transform 400ms ease;
          }

          .ev-clean-photo-card:hover .ev-clean-img {
            transform: scale(1.02);
          }
        `}</style>

        <div className="ev-hero-shell">
          <div className="ev-top-indicators">
            <span className="ev-live-pill">
              <span className="ev-pulse-dot" aria-hidden="true" />
              <span>Registration Open</span>
            </span>
            <span className="ev-date-chip">Saturday 7 November 2026 · Ibadan, Nigeria</span>
          </div>

          <div className="ev-hero-grid">
            <div className="ev-hero-copy">
              <h1 className="ev-hero-headline">
                The Founders <em>Buffet</em>
              </h1>
              <p className="ev-hero-sub">{E.subtitle}</p>
              <p className="ev-hero-summary">{E.summary}</p>
              <p className="ev-hero-feast-note">
                Real connections happen over food. A generous hot buffet dinner is served at circular banquet tables throughout the pitches so conversation flows naturally between founders and operators.
              </p>

              <div className="ev-dark-meta-strip">
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Date & Time</span>
                  <span className="ev-dark-meta-val">{E.date}</span>
                  <span className="ev-dark-meta-note">{E.time}</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Location</span>
                  <span className="ev-dark-meta-val">{E.city}</span>
                  <span className="ev-dark-meta-note">{E.venueNote}</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Format</span>
                  <span className="ev-dark-meta-val">10 Live Pitches</span>
                  <span className="ev-dark-meta-note">5m demo + 7m unvarnished critique</span>
                </div>
                <div className="ev-dark-meta-item">
                  <span className="ev-dark-meta-label">Capacity</span>
                  <span className="ev-dark-meta-val">80 Seats Maximum</span>
                  <span className="ev-dark-meta-note">Strictly enforced for guest intimacy</span>
                </div>
              </div>

              <div className="ev-action-bar">
                <a
                  href={E.lumaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ev-hero-btn-primary"
                >
                  <span>Register</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
                <Link href="/contact?topic=partner" className="ev-hero-text-link">
                  <span>Partner or panellist enquiries</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="ev-clean-photo-card">
              <Image
                src="/images/events/buffet-founders-serving.jpg"
                alt="Founders serving hot meals at The Founders Buffet in Ibadan"
                width={519}
                height={530}
                className="ev-clean-img"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pure Partner Showcase Strip: Clean, Spaced, Enhanced Image Only */}
      <section className="ev-pure-partner-section" aria-label="Ecosystem Partners">
        <style>{`
          .ev-pure-partner-section {
            background-color: #FFFFFF;
            padding: clamp(52px, 7vw, 84px) 0;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 1px solid rgba(24, 58, 55, 0.08);
          }

          .ev-pure-partner-shell {
            width: min(1200px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .ev-pure-partner-img {
            max-width: 100%;
            height: auto;
            object-fit: contain;
            filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.04));
          }
        `}</style>

        <div className="ev-pure-partner-shell">
          <Image
            src="/images/events/partners-strip.png"
            alt="Official Partners of The Founders Buffet: VestedWorld, LAVA, Resilience17, Odu'a Investment Company, nesta, izili, L.E.G.I.T Innovation Hub, StepUp Summit, Ibadan Tech Expo, Innovation & Scale Forum 26, SLA, Oyo Talent Tribe"
            width={984}
            height={175}
            className="ev-pure-partner-img"
          />
        </div>
      </section>

      {/* Centered Closing CTA with Popping Register Button */}
      <section className="ev-centered-closing-section" aria-label="Register for The Founders Buffet">
        <style>{`
          .ev-centered-closing-section {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(80px, 10vw, 128px) 0;
            text-align: center;
            position: relative;
            overflow: hidden;
            border-top: 1px solid rgba(184, 147, 63, 0.25);
          }

          .ev-centered-closing-section::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: clamp(400px, 60vw, 800px);
            height: clamp(300px, 45vw, 600px);
            background: radial-gradient(circle, rgba(184, 147, 63, 0.16) 0%, transparent 68%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-closing-content {
            width: min(840px, calc(100% - clamp(32px, 6vw, 80px)));
            margin: 0 auto;
            position: relative;
            z-index: 2;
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
            font-size: clamp(36px, 4.8vw, 60px);
            font-weight: 700;
            line-height: 1.1;
            color: #FFFFFF;
            letter-spacing: -0.03em;
            text-wrap: balance;
          }

          .ev-closing-body {
            margin: 0 0 12px;
            font-size: clamp(16.5px, 1.3vw, 19px);
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.88);
            max-width: 620px;
          }

          .ev-closing-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 24px;
            flex-wrap: wrap;
            margin-top: 8px;
          }

          /* Pop Register CTA Button */
          .ev-pop-register-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 56px;
            padding: 18px 46px;
            background: #B8933F;
            color: #102C2B;
            border: 2px solid #B8933F;
            border-radius: 4px;
            font: 700 15px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 8px 30px rgba(184, 147, 63, 0.45);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-pop-register-btn:hover {
            background: #FFFFFF;
            color: #102C2B;
            border-color: #FFFFFF;
            box-shadow: 0 10px 36px rgba(255, 255, 255, 0.4);
            transform: translateY(-3px);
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
