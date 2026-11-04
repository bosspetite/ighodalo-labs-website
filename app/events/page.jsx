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

      {/* Main Event Showcase & Overview */}
      <PageSection
        ground="milk"
        eyebrow="Next Event · 7 November 2026 · Ibadan"
        title="The Founders Buffet"
        lead="A private demo night in Ibadan, hosted by Ighodalo Labs. Ten founders show what they have built. A panel gives honest, practical feedback in front of the room. Everyone shares a good meal at the tables. The night belongs to the founders."
        id="buffet-overview"
      >
        <style>{`
          .ev-headline-lead {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(22px, 2.6vw, 32px);
            font-weight: 700;
            font-style: italic;
            letter-spacing: -0.02em;
            color: var(--gold-text);
            margin: -10px 0 28px;
          }

          /* Event logistics bar */
          .ev-meta-strip {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: clamp(16px, 2.5vw, 28px);
            padding: 24px clamp(20px, 3vw, 32px);
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-left: 4px solid #183A37;
            border-radius: 4px;
            margin-bottom: 34px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
          }

          @media (max-width: 860px) {
            .ev-meta-strip {
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
            }
          }

          @media (max-width: 500px) {
            .ev-meta-strip {
              grid-template-columns: 1fr;
              gap: 16px;
            }
          }

          .ev-meta-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .ev-meta-label {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .ev-meta-val {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 17px;
            font-weight: 700;
            line-height: 1.25;
            color: var(--pg-heading);
          }

          .ev-meta-note {
            font-size: 13px;
            line-height: 1.4;
            color: var(--pg-body);
          }

          /* Tagline Callout */
          .ev-callout-quote {
            padding: 20px 24px;
            background: #EDEBE6;
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
            margin-bottom: 32px;
            font-size: 16.5px;
            line-height: 1.55;
            font-weight: 500;
            color: var(--pg-heading);
          }

          /* CTA Row */
          .ev-cta-bar {
            display: flex;
            align-items: center;
            gap: 24px;
            flex-wrap: wrap;
            margin-bottom: 52px;
          }

          .ev-btn-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 52px;
            padding: 16px 38px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 2px;
            font: 700 14px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 4px 16px rgba(184, 147, 63, 0.3);
            transition: all 260ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-btn-primary:hover {
            background: #183A37;
            color: #F5F4F1;
            border-color: #183A37;
            box-shadow: 0 6px 20px rgba(24, 58, 55, 0.25);
            transform: translateY(-2px);
          }

          .ev-btn-primary .btn-arrow {
            font-size: 15px;
            transition: transform 200ms ease;
          }

          .ev-btn-primary:hover .btn-arrow {
            transform: translate(2px, -2px);
          }

          .ev-partner-text-link {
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

          .ev-partner-text-link:hover {
            color: var(--gold-text);
            border-color: var(--gold-text);
          }

          /* 4 Pillars */
          .ev-pillars-row {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
            margin-top: 10px;
          }

          @media (max-width: 960px) {
            .ev-pillars-row {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 580px) {
            .ev-pillars-row {
              grid-template-columns: 1fr;
            }
          }

          .ev-pillar-card {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 4px;
            padding: 24px 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            transition: border-color 220ms ease, transform 220ms ease;
          }

          .ev-pillar-card:hover {
            border-color: #B8933F;
            transform: translateY(-2px);
          }

          .ev-pillar-num {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            color: var(--gold-text);
            text-transform: uppercase;
          }

          .ev-pillar-card h3 {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.25;
            color: var(--pg-heading);
            letter-spacing: -0.01em;
          }

          .ev-pillar-card p {
            margin: 0;
            font-size: 14.5px;
            line-height: 1.55;
            color: var(--pg-body);
          }
        `}</style>

        <p className="ev-headline-lead">{E.subtitle}</p>

        <div className="ev-meta-strip">
          <div className="ev-meta-item">
            <span className="ev-meta-label">Date & Time</span>
            <span className="ev-meta-val">{E.date}</span>
            <span className="ev-meta-note">{E.time}</span>
          </div>
          <div className="ev-meta-item">
            <span className="ev-meta-label">Location</span>
            <span className="ev-meta-val">{E.city}</span>
            <span className="ev-meta-note">{E.venueNote}</span>
          </div>
          <div className="ev-meta-item">
            <span className="ev-meta-label">Format</span>
            <span className="ev-meta-val">10 Live Pitches</span>
            <span className="ev-meta-note">5m demo + 7m unvarnished critique</span>
          </div>
          <div className="ev-meta-item">
            <span className="ev-meta-label">Capacity</span>
            <span className="ev-meta-val">80 Seats Maximum</span>
            <span className="ev-meta-note">50 founders, 10 panellists, 20 guests</span>
          </div>
        </div>

        <div className="ev-callout-quote">
          {E.tagline}
        </div>

        <div className="ev-cta-bar">
          <a
            href={E.lumaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ev-btn-primary"
          >
            <span>Register</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
          <Link href="/contact?topic=partner" className="ev-partner-text-link">
            <span>Partner or panellist enquiries</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="ev-pillars-row">
          <div className="ev-pillar-card">
            <span className="ev-pillar-num">01 · Pitching</span>
            <h3>Five Minutes of Proof</h3>
            <p>
              Ten founders show what they have actually built. No pitch-deck vanity; only running products and genuine unit economics.
            </p>
          </div>
          <div className="ev-pillar-card">
            <span className="ev-pillar-num">02 · Hospitality</span>
            <h3>The Working Feast</h3>
            <p>
              Real conversation happens over food, not theatre rows. A hot buffet dinner is shared at circular tables throughout the pitches.
            </p>
          </div>
          <div className="ev-pillar-card">
            <span className="ev-pillar-num">03 · Feedback</span>
            <h3>The Lions' Den Panel</h3>
            <p>
              Seven minutes of direct, constructive examination from seasoned African operators evaluating commercial distribution and tech.
            </p>
          </div>
          <div className="ev-pillar-card">
            <span className="ev-pillar-num">04 · Community</span>
            <h3>50 Peer Founders</h3>
            <p>
              Fifty active African founders in the room asking questions, comparing notes, and forming coalitions without fundraising posturing.
            </p>
          </div>
        </div>
      </PageSection>

      {/* Ecosystem Partners & Sponsors: Multi-Tiered Layout */}
      <PageSection
        ground="warm"
        eyebrow="Convening The Ecosystem"
        title="Convened with leaders across African tech and investment."
        lead="Organisations, investment groups, regional tech hubs and talent networks united around African company creation."
      >
        <style>{`
          .ev-tiers-container {
            display: flex;
            flex-direction: column;
            gap: 40px;
            margin-top: 14px;
          }

          .ev-tier-section {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .ev-tier-header {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 16px;
            border-bottom: 1px solid var(--pg-rule);
            padding-bottom: 10px;
            flex-wrap: wrap;
          }

          .ev-tier-title {
            margin: 0;
            font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--pg-heading);
          }

          .ev-tier-desc {
            font-size: 13.5px;
            color: var(--pg-body);
          }

          .ev-tier-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 16px;
          }

          @media (max-width: 960px) {
            .ev-tier-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 500px) {
            .ev-tier-grid {
              grid-template-columns: 1fr;
            }
          }

          .ev-partner-tile {
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-radius: 4px;
            padding: 20px 22px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 100px;
            transition: all 220ms ease;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
          }

          .ev-partner-tile:hover {
            border-color: #B8933F;
            transform: translateY(-2px);
            box-shadow: 0 8px 18px rgba(184, 147, 63, 0.12);
          }

          .ev-partner-tile-name {
            font-family: 'Space Grotesk', monospace, sans-serif;
            font-size: 15px;
            font-weight: 700;
            color: var(--pg-heading);
            letter-spacing: 0.02em;
            line-height: 1.3;
          }

          .ev-partner-tile-type {
            font-size: 12px;
            font-weight: 500;
            color: var(--gold-text);
            margin-top: 8px;
            letter-spacing: 0.04em;
          }

          /* Partner Invitation Card */
          .ev-partner-invite-box {
            margin-top: 20px;
            padding: 26px 30px;
            background: #FFFFFF;
            border-left: 4px solid #183A37;
            border-radius: 0 4px 4px 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            flex-wrap: wrap;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
          }

          .ev-invite-copy h3 {
            margin: 0 0 4px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            color: var(--pg-heading);
          }

          .ev-invite-copy p {
            margin: 0;
            font-size: 14.5px;
            color: var(--pg-body);
          }

          .ev-invite-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font: 700 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            padding: 13px 24px;
            background: #183A37;
            color: #F5F4F1;
            border-radius: 2px;
            text-decoration: none;
            transition: all 220ms ease;
          }

          .ev-invite-btn:hover {
            background: #B8933F;
            color: #102C2B;
          }
        `}</style>

        <div className="ev-tiers-container">
          {E.partnerTiers && E.partnerTiers.map((tier) => (
            <div key={tier.tier} className="ev-tier-section">
              <div className="ev-tier-header">
                <h3 className="ev-tier-title">{tier.tier}</h3>
                <span className="ev-tier-desc">{tier.description}</span>
              </div>
              <div className="ev-tier-grid">
                {tier.partners.map((p) => (
                  <div key={p.name} className="ev-partner-tile">
                    <span className="ev-partner-tile-name">{p.name}</span>
                    <span className="ev-partner-tile-type">{p.type}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="ev-partner-invite-box">
            <div className="ev-invite-copy">
              <h3>Partner or Sponsor The Founders Buffet</h3>
              <p>Nominate a panellist, co-host a table, or provide market access and technical resources for active ventures.</p>
            </div>
            <Link href="/contact?topic=partner" className="ev-invite-btn">
              <span>Contact Partnerships Team →</span>
            </Link>
          </div>
        </div>
      </PageSection>

      {/* Run of Show & The Spirit of the Room */}
      <PageSection
        ground="milk"
        eyebrow="Run of Show & Atmosphere"
        title="An evening choreographed for maximum signal."
        lead="Clear schedule, ground rules, and an environment built around founder dignity."
      >
        <style>{`
          .ev-program-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
            gap: clamp(36px, 5vw, 68px);
            align-items: start;
            margin-top: 10px;
          }

          @media (max-width: 900px) {
            .ev-program-layout {
              grid-template-columns: 1fr;
              gap: 40px;
            }
          }

          /* Schedule Column */
          .ev-agenda-list {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .ev-agenda-row {
            display: grid;
            grid-template-columns: 130px 1fr;
            gap: 20px;
            padding: 20px 22px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.12);
            border-left: 3px solid #183A37;
            border-radius: 4px;
            align-items: baseline;
            transition: all 200ms ease;
          }

          .ev-agenda-row:hover {
            border-left-color: #B8933F;
            transform: translateX(3px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          }

          @media (max-width: 550px) {
            .ev-agenda-row {
              grid-template-columns: 1fr;
              gap: 8px;
            }
          }

          .ev-agenda-time {
            font: 700 13.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            color: var(--gold-text);
            font-variant-numeric: tabular-nums;
          }

          .ev-agenda-details h3 {
            margin: 0 0 5px;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 17.5px;
            font-weight: 700;
            color: var(--pg-heading);
            letter-spacing: -0.01em;
          }

          .ev-agenda-details p {
            margin: 0;
            font-size: 14px;
            line-height: 1.5;
            color: var(--pg-body);
          }

          /* Spirit Column */
          .ev-spirit-box {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .ev-spirit-title {
            margin: 0 0 6px;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .ev-spirit-card {
            display: flex;
            align-items: flex-start;
            gap: 16px;
            padding: 16px 20px;
            background: #EDEBE6;
            border-left: 3px solid #B8933F;
            border-radius: 0 4px 4px 0;
          }

          .ev-spirit-card-num {
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            color: var(--gold-text);
            padding-top: 2px;
          }

          .ev-spirit-card-text {
            font-size: 15px;
            line-height: 1.5;
            font-weight: 500;
            color: var(--pg-heading);
          }

          .ev-founder-notice {
            margin-top: 10px;
            padding: 18px 22px;
            background: #FFFFFF;
            border: 1px solid rgba(24, 58, 55, 0.14);
            border-radius: 4px;
            font-size: 14px;
            line-height: 1.6;
            color: var(--pg-body);
          }

          .ev-founder-notice strong {
            color: var(--pg-heading);
          }
        `}</style>

        <div className="ev-program-layout">
          <div className="ev-agenda-list">
            {E.schedule.map((s) => (
              <div key={s.time} className="ev-agenda-row">
                <span className="ev-agenda-time">{s.time}</span>
                <div className="ev-agenda-details">
                  <h3>{s.what}</h3>
                  <p>{s.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ev-spirit-box">
            <h3 className="ev-spirit-title">The Spirit of the Room</h3>
            {E.spirit.map((line, idx) => (
              <div key={line} className="ev-spirit-card">
                <span className="ev-spirit-card-num">0{idx + 1}</span>
                <span className="ev-spirit-card-text">{line}</span>
              </div>
            ))}

            <div className="ev-founder-notice">
              <strong>A note for founders:</strong> The Founders Buffet is not a route into the studio.
              Venture intake reopens in January 2027, and attending does not change that.
              Come for the room, the questions, the food, and the people.
            </div>
          </div>
        </div>
      </PageSection>

      {/* Room Size & Seat Breakdown */}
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
