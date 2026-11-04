import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import SocialCards from '../../components/ui/card-fan-carousel';
import { pageMetadata } from '../../lib/site.mjs';
import { FOUNDERS_BUFFET } from '../../lib/studio-content.mjs';

const PITCH_CARDS = [
  { imgUrl: '/images/people/david-aguiyi.jpg', alt: 'Cleanse.ng - David Aguiyi', linkUrl: '/ventures#cleanse-ng' },
  { imgUrl: '/images/people/aghughu-destiny.jpg', alt: 'OBN Nation - Aghughu Destiny', linkUrl: '/ventures#obn-nation' },
  { imgUrl: '/images/people/bassey-emmanuel.jpg', alt: 'PitchGrid - Bassey Emmanuel', linkUrl: '/ventures#pitchgrid' },
  { imgUrl: '/images/people/meshack-hart-kalada-belema.jpg', alt: 'Ajo Bot - Meshack Hart', linkUrl: '/ventures#ajo-bot' },
  { imgUrl: '/images/people/shalom-sunny.jpg', alt: 'Qualify Africa - Shalom Sunny', linkUrl: '/ventures#qualify-africa' },
  { imgUrl: '/images/people/christian-sada.jpg', alt: 'Venture Library - Christian Sada', linkUrl: '/ventures#venture-library' },
  { imgUrl: '/images/people/muyiwa-ajimuse.jpg', alt: 'Briston - Dr Muyiwa Ajimuse', linkUrl: '/ventures#briston' },
  { imgUrl: '/images/people/ola-amosu.jpg', alt: 'Ola Visuals - Ola Amosu', linkUrl: '/ventures#ola-visuals' },
  { imgUrl: '/images/people/desmond-aghughu.jpg', alt: 'Tickwire - Desmond Aghughu', linkUrl: '/ventures#tickwire' },
  { imgUrl: '/images/events/african-founders-demo-night.jpg', alt: 'The Founders Buffet Demo Night', linkUrl: 'https://luma.com/ine0cvdt' }
];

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

      {/* Hero Festival Stage */}
      <section className="ev-festival-hero" aria-label="The Founders Buffet Overview">
        <style>{`
          .ev-festival-hero {
            background-color: #102C2B;
            color: #F5F4F1;
            padding: clamp(68px, 8vw, 110px) 0 clamp(60px, 7vw, 90px);
            position: relative;
            overflow: hidden;
            border-bottom: 1px solid rgba(184, 147, 63, 0.24);
          }

          /* Ambient Gold & Forest Glow */
          .ev-festival-hero::before {
            content: '';
            position: absolute;
            top: -120px;
            right: -100px;
            width: clamp(340px, 45vw, 650px);
            height: clamp(340px, 45vw, 650px);
            background: radial-gradient(circle, rgba(184, 147, 63, 0.16) 0%, transparent 68%);
            pointer-events: none;
            z-index: 1;
          }

          .ev-festival-hero::after {
            content: '';
            position: absolute;
            bottom: -140px;
            left: -100px;
            width: clamp(300px, 40vw, 550px);
            height: clamp(300px, 40vw, 550px);
            background: radial-gradient(circle, rgba(33, 73, 69, 0.35) 0%, transparent 70%);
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
            animation: evPulse 2s ease-in-out infinite;
          }

          @keyframes evPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.35; transform: scale(0.8); }
          }

          .ev-edition-pill {
            font: 600 12.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: rgba(245, 244, 241, 0.7);
          }

          .ev-hero-head {
            max-width: 980px;
          }

          .ev-hero-title {
            margin: 0 0 16px;
            font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(42px, 6.2vw, 86px);
            font-weight: 700;
            line-height: 0.98;
            letter-spacing: -0.04em;
            color: #F5F4F1;
          }

          .ev-gold-serif {
            color: #C9A54E;
            font-style: italic;
          }

          .ev-hero-subtitle {
            margin: 0 0 28px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.4vw, 29px);
            font-weight: 600;
            line-height: 1.25;
            letter-spacing: -0.02em;
            color: rgba(245, 244, 241, 0.88);
          }

          .ev-hero-description {
            max-width: 740px;
            margin: 0 0 34px;
            font-size: clamp(16.5px, 1.2vw, 19.5px);
            line-height: 1.62;
            color: rgba(245, 244, 241, 0.82);
          }

          /* Key facts bar */
          .ev-facts-ribbon {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: clamp(16px, 2.5vw, 28px);
            padding: 24px clamp(20px, 3vw, 32px);
            background: rgba(24, 58, 55, 0.65);
            border: 1px solid rgba(245, 244, 241, 0.14);
            border-radius: 4px;
            margin-bottom: 38px;
            backdrop-filter: blur(8px);
          }

          @media (max-width: 860px) {
            .ev-facts-ribbon {
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
            }
          }

          @media (max-width: 480px) {
            .ev-facts-ribbon {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }

          .ev-ribbon-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .ev-ribbon-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-ribbon-value {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 17px;
            font-weight: 700;
            line-height: 1.25;
            color: #F5F4F1;
          }

          .ev-ribbon-sub {
            font-size: 13px;
            line-height: 1.4;
            color: rgba(245, 244, 241, 0.68);
          }

          .ev-hero-actions {
            display: flex;
            align-items: center;
            gap: 22px;
            flex-wrap: wrap;
          }

          .ev-btn-register {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 54px;
            padding: 16px 40px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 2px;
            font: 700 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 4px 18px rgba(184, 147, 63, 0.35);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-btn-register:hover {
            background: #F5F4F1;
            color: #102C2B;
            border-color: #F5F4F1;
            box-shadow: 0 6px 24px rgba(245, 244, 241, 0.28);
            transform: translateY(-2px);
          }

          .ev-btn-register .btn-arrow {
            font-size: 16px;
            transition: transform 200ms ease;
          }

          .ev-btn-register:hover .btn-arrow {
            transform: translate(2px, -2px);
          }

          .ev-partner-enquiry-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            min-height: 54px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.06em;
            color: rgba(245, 244, 241, 0.88);
            text-decoration: none;
            border-bottom: 1px solid rgba(245, 244, 241, 0.3);
            transition: color 200ms ease, border-color 200ms ease;
          }

          .ev-partner-enquiry-link:hover {
            color: #C9A54E;
            border-color: #C9A54E;
          }
        `}</style>

        <div className="ev-hero-shell">
          <div className="ev-top-indicators">
            <span className="ev-live-pill">
              <span className="ev-pulse-dot" />
              Registration Open
            </span>
            <span className="ev-edition-pill">{E.date} · {E.city}</span>
          </div>

          <div className="ev-hero-head">
            <h1 className="ev-hero-title">
              The Founders <span className="ev-gold-serif">Buffet</span>
            </h1>
            <p className="ev-hero-subtitle">{E.subtitle}</p>
            <p className="ev-hero-description">
              Ten founders pitch live to a panel, in front of fifty founders. No investments. Honest feedback only.
              Everyone shares a good meal at the tables. The night belongs to the founders.
            </p>
          </div>

          <div className="ev-facts-ribbon">
            <div className="ev-ribbon-item">
              <span className="ev-ribbon-label">Date & Time</span>
              <span className="ev-ribbon-value">{E.date}</span>
              <span className="ev-ribbon-sub">{E.time}</span>
            </div>
            <div className="ev-ribbon-item">
              <span className="ev-ribbon-label">Location</span>
              <span className="ev-ribbon-value">{E.city}</span>
              <span className="ev-ribbon-sub">{E.venueNote}</span>
            </div>
            <div className="ev-ribbon-item">
              <span className="ev-ribbon-label">Format</span>
              <span className="ev-ribbon-value">10 Pitches · Working Buffet</span>
              <span className="ev-ribbon-sub">5m pitch + 7m panel examination</span>
            </div>
            <div className="ev-ribbon-item">
              <span className="ev-ribbon-label">Capacity</span>
              <span className="ev-ribbon-value">80 Seats Maximum</span>
              <span className="ev-ribbon-sub">50 founders, 10 lions, 20 guests</span>
            </div>
          </div>

          <div className="ev-hero-actions">
            <a
              href={E.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-btn-register"
            >
              <span>Register</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <Link href="/contact?topic=partner" className="ev-partner-enquiry-link">
              <span>Partner or panellist enquiries</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Creative Showcase Section: The Official Invitation & Pass */}
      <PageSection
        ground="milk"
        eyebrow="Official Invitation"
        title="Real food. Real products. Honest truth."
        lead="The Founders Buffet is an intimate, working evening engineered for candid feedback, real food and lasting relationships."
        id="invitation-showcase"
      >
        <style>{`
          .ev-invitation-container {
            display: grid;
            grid-template-columns: minmax(320px, 0.9fr) minmax(0, 1.1fr);
            gap: clamp(36px, 5.5vw, 76px);
            align-items: center;
            margin-top: 10px;
          }

          @media (max-width: 960px) {
            .ev-invitation-container {
              grid-template-columns: 1fr;
              gap: 40px;
            }
          }

          /* Tilted Collector's Pass Frame */
          .ev-pass-showcase {
            position: relative;
            display: flex;
            justify-content: center;
          }

          .ev-pass-card {
            position: relative;
            background: #183A37;
            border: 2px solid #B8933F;
            border-radius: 8px;
            padding: 14px;
            box-shadow: 0 28px 60px -15px rgba(24, 58, 55, 0.45);
            max-width: 480px;
            width: 100%;
            transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 350ms ease;
          }

          .ev-pass-card:hover {
            transform: translateY(-6px) rotate(0.5deg);
            box-shadow: 0 36px 70px -15px rgba(24, 58, 55, 0.55);
          }

          .ev-pass-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 10px 14px;
            border-bottom: 1px solid rgba(184, 147, 63, 0.35);
            margin-bottom: 12px;
          }

          .ev-pass-brand {
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-pass-badge {
            font: 600 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            padding: 4px 10px;
            background: rgba(184, 147, 63, 0.2);
            border-radius: 3px;
            color: #F5F4F1;
          }

          .ev-pass-image-wrap {
            position: relative;
            width: 100%;
            border-radius: 4px;
            overflow: hidden;
          }

          .ev-pass-image {
            width: 100%;
            height: auto;
            display: block;
            border-radius: 4px;
          }

          .ev-pass-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 10px 6px;
            color: rgba(245, 244, 241, 0.85);
            font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.06em;
          }

          .ev-pass-seat {
            color: #C9A54E;
            text-transform: uppercase;
          }

          /* Highlights List */
          .ev-showcase-features {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .ev-feature-item {
            display: flex;
            align-items: flex-start;
            gap: 18px;
            padding: 20px 24px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
            transition: all 250ms ease;
          }

          .ev-feature-item:hover {
            border-left-color: #B8933F;
            transform: translateX(4px);
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
          }

          .ev-feature-icon {
            font-size: 24px;
            line-height: 1;
            flex-shrink: 0;
            padding-top: 2px;
          }

          .ev-feature-content h3 {
            margin: 0 0 6px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18.5px;
            font-weight: 700;
            color: var(--pg-heading);
            letter-spacing: -0.01em;
          }

          .ev-feature-content p {
            margin: 0;
            font-size: 15px;
            line-height: 1.55;
            color: var(--pg-body);
          }

          .ev-showcase-actions {
            margin-top: 10px;
            display: flex;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
          }

          .ev-showcase-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 50px;
            padding: 15px 34px;
            background: #183A37;
            color: #F5F4F1;
            border: 1px solid #183A37;
            border-radius: 2px;
            font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 240ms ease;
          }

          .ev-showcase-btn:hover {
            background: #B8933F;
            color: #102C2B;
            border-color: #B8933F;
            transform: translateY(-2px);
          }
        `}</style>

        <div className="ev-invitation-container">
          <div className="ev-pass-showcase">
            <div className="ev-pass-card">
              <div className="ev-pass-header">
                <span className="ev-pass-brand">Ighodalo Labs · Private Demo Night</span>
                <span className="ev-pass-badge">Pass 01 of 80</span>
              </div>
              <div className="ev-pass-image-wrap">
                <Image
                  src={E.posterImage || '/images/events/founders-buffet-poster.jpg'}
                  alt="The Founders Buffet - Official Invitation"
                  width={1024}
                  height={1024}
                  className="ev-pass-image"
                  priority
                />
              </div>
              <div className="ev-pass-footer">
                <span className="ev-pass-seat">Saturday 7 Nov 2026 · Ibadan</span>
                <span>Honest Feedback Only</span>
              </div>
            </div>
          </div>

          <div className="ev-showcase-features">
            <div className="ev-feature-item">
              <span className="ev-feature-icon" aria-hidden="true">🍛</span>
              <div className="ev-feature-content">
                <h3>The Working Feast</h3>
                <p>
                  True connections happen over food, not cold theatre seats. A hot, generous buffet is served
                  at circular banquet tables throughout the pitches so conversation flows naturally.
                </p>
              </div>
            </div>

            <div className="ev-feature-item">
              <span className="ev-feature-icon" aria-hidden="true">⚡</span>
              <div className="ev-feature-content">
                <h3>Ten Live Pitches</h3>
                <p>
                  Five minutes to demonstrate real software, hardware, and operational proof. No vanity slides
                  or inflated GMV claims; only working products.
                </p>
              </div>
            </div>

            <div className="ev-feature-item">
              <span className="ev-feature-icon" aria-hidden="true">🦁</span>
              <div className="ev-feature-content">
                <h3>The Lions' Den Panel</h3>
                <p>
                  Seven minutes of direct, unvarnished questions from seasoned operators and institutional leads
                  evaluating unit economics, distribution, and resilience.
                </p>
              </div>
            </div>

            <div className="ev-feature-item">
              <span className="ev-feature-icon" aria-hidden="true">🤝</span>
              <div className="ev-feature-content">
                <h3>Curated 80-Seat Room</h3>
                <p>
                  Fifty ambitious peer founders, ten panellists, and twenty partners. Every guest in the room
                  understands the African operating terrain firsthand.
                </p>
              </div>
            </div>

            <div className="ev-showcase-actions">
              <a
                href={E.lumaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ev-showcase-btn"
              >
                <span>Register</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link href="/contact?topic=partner" className="ev-partner-enquiry-link" style={{ color: 'var(--pg-heading)' }}>
                <span>Partner with the event →</span>
              </Link>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Ecosystem Partners Grid */}
      <PageSection
        ground="warm"
        eyebrow="Convening The Ecosystem"
        title="Backed by leaders across African tech and investment."
        lead="Organisations and partners uniting around early-stage African founders."
      >
        <style>{`
          .ev-partners-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 16px;
            margin-top: 10px;
          }

          @media (max-width: 960px) {
            .ev-partners-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (max-width: 640px) {
            .ev-partners-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 12px;
            }
          }

          .ev-partner-card {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 4px;
            padding: 22px 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            min-height: 90px;
            transition: all 250ms ease;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
          }

          .ev-partner-card:hover {
            border-color: #B8933F;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(184, 147, 63, 0.14);
          }

          .ev-partner-name {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 13.5px;
            font-weight: 700;
            letter-spacing: 0.04em;
            color: var(--pg-heading);
            line-height: 1.35;
          }
        `}</style>

        <div className="ev-partners-grid">
          {E.partners && E.partners.map((p) => (
            <div key={p.name} className="ev-partner-card">
              <span className="ev-partner-name">{p.name}</span>
            </div>
          ))}
        </div>
      </PageSection>

      {/* The 10 Pitches on Stage - Interactive Fan Deck */}
      <PageSection
        ground="milk"
        eyebrow="The Pitches on Stage"
        title="Ten ventures. Ten live proofs."
        lead="Explore the founders and ventures taking the floor in the Lions' Den on Saturday 7 November. Hover or cycle through the deck to inspect each builder."
      >
        <SocialCards cards={PITCH_CARDS} />
      </PageSection>

      {/* Atmosphere & The Spirit of the Room */}
      <PageSection
        ground="forest"
        eyebrow="The Spirit of the Room"
        title="Truth. Dignity. Mutual respect."
        lead="The ground rules that make The Founders Buffet an unforgettable room."
      >
        <style>{`
          .ev-spirit-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
            gap: clamp(32px, 5vw, 64px);
            align-items: center;
          }

          @media (max-width: 900px) {
            .ev-spirit-layout {
              grid-template-columns: 1fr;
              gap: 36px;
            }
          }

          .ev-spirit-rules {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .ev-rule-item {
            display: flex;
            align-items: flex-start;
            gap: 16px;
            padding: 18px 22px;
            background: rgba(245, 244, 241, 0.06);
            border: 1px solid rgba(245, 244, 241, 0.14);
            border-left: 3px solid #C9A54E;
            border-radius: 0 4px 4px 0;
            transition: all 200ms ease;
          }

          .ev-rule-item:hover {
            background: rgba(245, 244, 241, 0.1);
            border-left-color: #F5F4F1;
          }

          .ev-rule-icon {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-weight: 700;
            font-size: 13px;
            color: #C9A54E;
            padding-top: 2px;
          }

          .ev-rule-text {
            font-size: 15.5px;
            line-height: 1.55;
            color: #F5F4F1;
            font-weight: 500;
          }

          .ev-atmosphere-img-wrap {
            position: relative;
            border-radius: 6px;
            overflow: hidden;
            border: 1px solid rgba(184, 147, 63, 0.4);
            box-shadow: 0 20px 48px -10px rgba(0, 0, 0, 0.45);
          }

          .ev-atmosphere-img {
            width: 100%;
            height: auto;
            display: block;
            object-fit: cover;
          }

          .ev-atmosphere-caption {
            padding: 16px 20px;
            background: #102C2B;
            color: #F5F4F1;
            font: 500 13px/1.45 'Space Grotesk', monospace, sans-serif;
            border-top: 1px solid rgba(184, 147, 63, 0.3);
          }

          .ev-atmosphere-caption strong {
            color: #C9A54E;
            display: block;
            margin-bottom: 2px;
            font-size: 14px;
          }

          .ev-intake-note-forest {
            margin-top: 20px;
            padding: 18px 22px;
            background: rgba(184, 147, 63, 0.15);
            border: 1px solid rgba(184, 147, 63, 0.4);
            border-radius: 4px;
            font-size: 14.5px;
            line-height: 1.6;
            color: rgba(245, 244, 241, 0.9);
          }

          .ev-intake-note-forest strong {
            color: #C9A54E;
          }
        `}</style>

        <div className="ev-spirit-layout">
          <div className="ev-spirit-rules">
            {E.spirit.map((line, idx) => (
              <div key={line} className="ev-rule-item">
                <span className="ev-rule-icon">0{idx + 1}</span>
                <span className="ev-rule-text">{line}</span>
              </div>
            ))}

            <div className="ev-intake-note-forest">
              <strong>A note for founders:</strong> The Founders Buffet is not a route into the studio.
              Venture intake reopens in January 2027, and attending does not change that.
              Come for the room, the questions, the food, and the people.
            </div>
          </div>

          <div className="ev-atmosphere-wrap">
            <div className="ev-atmosphere-img-wrap">
              <Image
                src={E.atmosphereImage || '/images/events/african-founders-demo-night.jpg'}
                alt="Black African tech founders and builders collaborating in discussion"
                width={1920}
                height={1080}
                className="ev-atmosphere-img"
              />
              <div className="ev-atmosphere-caption">
                <strong>The Room Matters</strong>
                When founders and builders share a room, real answers replace assumptions.
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Schedule / Agenda Timeline */}
      <PageSection
        ground="milk"
        eyebrow="Run of Show"
        title="An evening choreographed for maximum signal."
        lead="From red carpet arrival to open floor demos and late evening networking."
      >
        <style>{`
          .ev-timeline {
            display: flex;
            flex-direction: column;
            gap: 16px;
            max-width: 860px;
            margin-top: 10px;
          }

          .ev-time-slot {
            display: grid;
            grid-template-columns: 140px 1fr;
            gap: 24px;
            padding: 22px 26px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            align-items: baseline;
            transition: all 220ms ease;
          }

          .ev-time-slot:hover {
            border-left-color: #B8933F;
            transform: translateX(4px);
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
          }

          @media (max-width: 600px) {
            .ev-time-slot {
              grid-template-columns: 1fr;
              gap: 10px;
              padding: 18px 20px;
            }
          }

          .ev-time-stamp {
            font: 700 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: #7A5F1E;
            font-variant-numeric: tabular-nums;
          }

          .ev-slot-details h3 {
            margin: 0 0 6px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18px;
            font-weight: 700;
            color: var(--pg-heading);
            letter-spacing: -0.01em;
          }

          .ev-slot-details p {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.55;
            color: var(--pg-body);
          }
        `}</style>

        <div className="ev-timeline">
          {E.schedule.map((s) => (
            <div key={s.time} className="ev-time-slot">
              <span className="ev-time-stamp">{s.time}</span>
              <div className="ev-slot-details">
                <h3>{s.what}</h3>
                <p>{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      {/* Room Composition */}
      <PageSection
        ground="warm"
        eyebrow="Room Size & Composition"
        title="Eighty seats. Every seat counts."
      >
        <style>{`
          .ev-room-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 24px;
          }

          @media (max-width: 860px) {
            .ev-room-grid {
              grid-template-columns: 1fr;
              gap: 18px;
            }
          }

          .ev-room-card {
            background: #FFFFFF;
            border-top: 3px solid #B8933F;
            border-radius: 4px;
            padding: 28px 24px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          }

          .ev-room-count {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(38px, 4vw, 52px);
            font-weight: 700;
            line-height: 1;
            letter-spacing: -0.04em;
            color: #7A5F1E;
          }

          .ev-room-who {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 20px;
            font-weight: 700;
            color: var(--pg-heading);
          }

          .ev-room-detail {
            margin: 0;
            font-size: 15px;
            line-height: 1.55;
            color: var(--pg-body);
          }
        `}</style>

        <div className="ev-room-grid">
          {E.room.map((c) => (
            <article key={c.who} className="ev-room-card">
              <span className="ev-room-count">{c.count}</span>
              <h3 className="ev-room-who">{c.who}</h3>
              <p className="ev-room-detail">{c.detail}</p>
            </article>
          ))}
        </div>
      </PageSection>

      {/* Final Call to Action */}
      <ClosingCTA
        eyebrow="The Founders Buffet"
        title="Ready to be in the room?"
        body="Reserve your seat for Saturday 7 November 2026 in Ibadan. Attendance is capped strictly at 80 founders, partners and builders."
        primaryHref={E.lumaUrl}
        primaryLabel="Register"
        secondaryHref="/contact?topic=partner"
        secondaryLabel="Partner or sponsor enquiries"
      />
    </main>
  );
}
