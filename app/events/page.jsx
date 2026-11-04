import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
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

      {/* Main Event Hero & Showcase */}
      <PageSection ground="milk" eyebrow="Next Event" title="" id="buffet-hero">
        <style>{`
          .ev-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
            gap: clamp(36px, 5vw, 68px);
            align-items: center;
          }

          @media (max-width: 960px) {
            .ev-hero-grid {
              grid-template-columns: 1fr;
              gap: 36px;
            }
          }

          .ev-badge-row {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 20px;
          }

          .ev-live-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 14px;
            background: rgba(184, 147, 63, 0.15);
            border: 1px solid rgba(184, 147, 63, 0.45);
            border-radius: 999px;
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #7A5F1E;
          }

          .ev-live-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #B8933F;
            box-shadow: 0 0 8px #B8933F;
            animation: evPulse 2s ease-in-out infinite;
          }

          @keyframes evPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.85); }
          }

          .ev-date-pill {
            font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: var(--pg-body);
          }

          .ev-main-title {
            margin: 0 0 10px;
            font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(38px, 5vw, 66px);
            font-weight: 700;
            line-height: 1.02;
            letter-spacing: -0.04em;
            color: var(--pg-heading);
          }

          .ev-gold-buffet {
            color: #B8933F;
            font-style: italic;
          }

          .ev-subtitle {
            margin: 0 0 24px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(19px, 2.2vw, 26px);
            font-weight: 600;
            line-height: 1.25;
            letter-spacing: -0.02em;
            color: var(--pg-body);
          }

          .ev-tagline-card {
            padding: 18px 22px;
            background: #EDEBE6;
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
            margin-bottom: 28px;
            font-size: 16px;
            line-height: 1.55;
            font-weight: 500;
            color: var(--pg-heading);
          }

          .ev-logistics-card {
            background: #183A37;
            color: #F5F4F1;
            padding: 22px 26px;
            border-radius: 4px;
            margin-bottom: 30px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            box-shadow: 0 12px 28px -8px rgba(24, 58, 55, 0.28);
          }

          @media (max-width: 580px) {
            .ev-logistics-card {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }

          .ev-log-block {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .ev-log-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: #C9A54E;
          }

          .ev-log-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16.5px;
            font-weight: 700;
            line-height: 1.25;
            color: #F5F4F1;
          }

          .ev-log-sub {
            font-size: 13px;
            line-height: 1.4;
            color: rgba(245, 244, 241, 0.72);
          }

          .ev-cta-group {
            display: flex;
            align-items: center;
            gap: 20px;
            flex-wrap: wrap;
            margin-bottom: 30px;
          }

          .ev-register-btn-hero {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 52px;
            padding: 16px 36px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 2px;
            font: 700 13.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 4px 16px rgba(184, 147, 63, 0.35);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-register-btn-hero:hover {
            background: #183A37;
            color: #F5F4F1;
            border-color: #183A37;
            box-shadow: 0 6px 20px rgba(24, 58, 55, 0.35);
            transform: translateY(-2px);
          }

          .ev-register-btn-hero .btn-arrow {
            font-size: 15px;
            transition: transform 200ms ease;
          }

          .ev-register-btn-hero:hover .btn-arrow {
            transform: translate(2px, -2px);
          }

          .ev-partner-link {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.06em;
            color: var(--pg-heading);
            text-decoration: none;
            border-bottom: 1px solid var(--pg-rule);
            padding-bottom: 3px;
            transition: color 200ms ease, border-color 200ms ease;
          }

          .ev-partner-link:hover {
            color: #7A5F1E;
            border-color: #7A5F1E;
          }

          .ev-highlight-pills {
            display: flex;
            align-items: center;
            gap: 8px 16px;
            flex-wrap: wrap;
            padding-top: 20px;
            border-top: 1px solid var(--pg-hair);
          }

          .ev-pill-item {
            font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
            color: var(--pg-body);
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }

          .ev-pill-item::before {
            content: '✓';
            color: #7A5F1E;
            font-weight: 700;
          }

          /* Poster Image Card on the Right */
          .ev-poster-frame {
            position: relative;
            background: #183A37;
            border: 1px solid rgba(184, 147, 63, 0.4);
            border-radius: 6px;
            padding: 10px;
            box-shadow: 0 24px 48px -12px rgba(24, 58, 55, 0.35);
            overflow: hidden;
            transition: transform 300ms ease, box-shadow 300ms ease;
          }

          .ev-poster-frame:hover {
            transform: translateY(-4px);
            box-shadow: 0 32px 56px -12px rgba(24, 58, 55, 0.45);
          }

          .ev-poster-image {
            width: 100%;
            height: auto;
            border-radius: 4px;
            display: block;
          }

          .ev-poster-caption {
            margin-top: 12px;
            padding: 4px 6px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: #F5F4F1;
            font: 600 12px/1.4 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.05em;
          }

          .ev-poster-caption span:first-child {
            color: #C9A54E;
            text-transform: uppercase;
          }

          .ev-poster-caption span:last-child {
            color: rgba(245, 244, 241, 0.75);
          }
        `}</style>

        <div className="ev-hero-grid">
          <div className="ev-hero-content">
            <div className="ev-badge-row">
              <span className="ev-live-badge">
                <span className="ev-live-dot" />
                Registration Live
              </span>
              <span className="ev-date-pill">{E.date} · {E.city}</span>
            </div>

            <h1 className="ev-main-title">
              The Founders <span className="ev-gold-buffet">Buffet</span>
            </h1>
            <p className="ev-subtitle">{E.subtitle}</p>

            <div className="ev-tagline-card">
              {E.tagline}
            </div>

            <div className="ev-logistics-card">
              <div className="ev-log-block">
                <span className="ev-log-label">When</span>
                <span className="ev-log-val">{E.date}</span>
                <span className="ev-log-sub">{E.time}</span>
              </div>
              <div className="ev-log-block">
                <span className="ev-log-label">Where</span>
                <span className="ev-log-val">{E.city}</span>
                <span className="ev-log-sub">{E.venueNote}</span>
              </div>
            </div>

            <div className="ev-cta-group">
              <a
                href={E.lumaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ev-register-btn-hero"
              >
                <span>Register</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <Link href="/contact?topic=partner" className="ev-partner-link">
                <span>Partner or panellist enquiries</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="ev-highlight-pills">
              <span className="ev-pill-item">10 Live Pitches</span>
              <span className="ev-pill-item">50 Peer Founders</span>
              <span className="ev-pill-item">Hot Buffet Dinner</span>
              <span className="ev-pill-item">Strictly 80 Capacity</span>
            </div>
          </div>

          <div className="ev-poster-wrap">
            <div className="ev-poster-frame">
              <Image
                src={E.posterImage || '/images/events/founders-buffet-poster.jpg'}
                alt="The Founders Buffet - A Demo Night in the Lions' Den hosted by Ighodalo Labs in Ibadan"
                width={1024}
                height={1024}
                priority
                className="ev-poster-image"
              />
              <div className="ev-poster-caption">
                <span>Demo Night In Ibadan</span>
                <span>Hosted by Ighodalo Labs</span>
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Partners / Ecosystem Conveners */}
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

      {/* The 4 Pillars of the Experience */}
      <PageSection
        ground="forest"
        eyebrow="The Experience"
        title="Built around founders. Not optics."
        lead="Most demo days are performance art for fundraising. The Founders Buffet is an intimate, working evening engineered for candid feedback, real food and lasting relationships."
      >
        <style>{`
          .ev-pillars-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
            margin-top: 12px;
          }

          @media (max-width: 768px) {
            .ev-pillars-grid {
              grid-template-columns: 1fr;
              gap: 18px;
            }
          }

          .ev-pillar-card {
            background: rgba(245, 244, 241, 0.06);
            border: 1px solid rgba(245, 244, 241, 0.14);
            border-radius: 4px;
            padding: clamp(24px, 3.5vw, 36px);
            display: flex;
            flex-direction: column;
            gap: 14px;
            transition: border-color 250ms ease, background-color 250ms ease;
          }

          .ev-pillar-card:hover {
            border-color: rgba(201, 165, 78, 0.45);
            background: rgba(245, 244, 241, 0.09);
          }

          .ev-pillar-num {
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            color: var(--gold-text);
            text-transform: uppercase;
          }

          .ev-pillar-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.3vw, 26px);
            font-weight: 700;
            line-height: 1.22;
            color: #F5F4F1;
            letter-spacing: -0.02em;
          }

          .ev-pillar-body {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.62;
            color: rgba(245, 244, 241, 0.82);
          }
        `}</style>

        <div className="ev-pillars-grid">
          <article className="ev-pillar-card">
            <span className="ev-pillar-num">01 · Pitching</span>
            <h3 className="ev-pillar-title">Five Minutes of Proof</h3>
            <p className="ev-pillar-body">
              Ten founders show what they have actually built and shipped. No slide vanity, no inflated GMV claims.
              Five minutes to demonstrate real product and economics, followed by seven minutes of direct panel examination.
            </p>
          </article>

          <article className="ev-pillar-card">
            <span className="ev-pillar-num">02 · Hospitality</span>
            <h3 className="ev-pillar-title">Real Dinner at Round Tables</h3>
            <p className="ev-pillar-body">
              True connections happen over food, not cold theatre seats. Everyone shares a hot, generous meal at round
              banquet tables. The room stays relaxed, open, and conversational through every pitch.
            </p>
          </article>

          <article className="ev-pillar-card">
            <span className="ev-pillar-num">03 · Feedback</span>
            <h3 className="ev-pillar-title">The Lions' Den Panel</h3>
            <p className="ev-pillar-body">
              Ten seasoned operators and ecosystem leads give honest, practical critique in front of the room.
              Feedback is about the commercial model, technical architecture, and unit economics — not personal critique.
            </p>
          </article>

          <article className="ev-pillar-card">
            <span className="ev-pillar-num">04 · Community</span>
            <h3 className="ev-pillar-title">50 Peer Founders</h3>
            <p className="ev-pillar-body">
              Forty additional early-stage founders in the room asking questions, sharing vendor contacts, and testing
              ideas. You leave the room with allies, partners, and peer operators who know what you are building.
            </p>
          </article>
        </div>
      </PageSection>

      {/* Atmosphere & The Spirit */}
      <PageSection
        ground="warm"
        eyebrow="The Spirit of the Room"
        title="Truth. Dignity. Mutual respect."
        lead="The ground rules that make The Founders Buffet an unforgettable room."
      >
        <style>{`
          .ev-spirit-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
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
            padding: 16px 20px;
            background: #FFFFFF;
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
          }

          .ev-rule-icon {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-weight: 700;
            font-size: 13px;
            color: #7A5F1E;
            padding-top: 2px;
          }

          .ev-rule-text {
            font-size: 15.5px;
            line-height: 1.5;
            color: var(--pg-heading);
            font-weight: 500;
          }

          .ev-atmosphere-img-wrap {
            position: relative;
            border-radius: 6px;
            overflow: hidden;
            border: 1px solid rgba(24, 58, 55, 0.2);
            box-shadow: 0 16px 36px -8px rgba(24, 58, 55, 0.25);
          }

          .ev-atmosphere-img {
            width: 100%;
            height: auto;
            display: block;
            object-fit: cover;
          }

          .ev-atmosphere-caption {
            padding: 14px 18px;
            background: #183A37;
            color: #F5F4F1;
            font: 500 13px/1.45 'Space Grotesk', monospace, sans-serif;
          }

          .ev-atmosphere-caption strong {
            color: #C9A54E;
            display: block;
            margin-bottom: 2px;
          }

          .ev-intake-note {
            margin-top: 24px;
            padding: 18px 22px;
            background: rgba(184, 147, 63, 0.12);
            border: 1px solid rgba(184, 147, 63, 0.35);
            border-radius: 4px;
            font-size: 14.5px;
            line-height: 1.6;
            color: var(--pg-body);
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

            <div className="ev-intake-note">
              <strong>A note for founders:</strong> The Founders Buffet is not a route into the studio.
              Venture intake reopens in January 2027, and attending does not change that.
              Come for the room, the questions, the food, and the people.
            </div>
          </div>

          <div className="ev-atmosphere-wrap">
            <div className="ev-atmosphere-img-wrap">
              <Image
                src="/images/nigeria-carousel-04.jpg"
                alt="Founders and builders in collaborative discussion"
                width={1920}
                height={1280}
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
        lead="From red carpet arrival to open floor demos and late evening discussions."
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
