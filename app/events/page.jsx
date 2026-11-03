import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { FOUNDERS_BUFFET } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Events',
  description:
    'The Founders Buffet, Saturday 7 November 2026 in Ibadan. Ten founders pitch to a room of partners, builders and operators.',
  path: '/events'
});

const E = FOUNDERS_BUFFET;

export default function Events() {
  return (
    <main id="main">
      <PageIntro eyebrow="Events" title="Where the room matters as much as the room's agenda.">
        <p>
          Company building is a contact sport. We run events so founders, builders and partners are in the
          same place at the same time, which is the one thing the ecosystem is usually missing.
        </p>
      </PageIntro>

      <PageSection
        ground="milk"
        eyebrow="Next event"
        title={E.name}
        lead={E.summary}
      >
        <style>{`
          .ev-top-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            flex-wrap: wrap;
            margin: 0 0 28px;
          }

          .ev-headline {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 2.2vw, 27px);
            font-weight: 700;
            font-style: italic;
            letter-spacing: -0.02em;
            color: var(--gold-text);
          }

          .ev-register-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 48px;
            padding: 14px 28px;
            background: #B8933F;
            color: #102C2B;
            border: 1px solid #B8933F;
            border-radius: 2px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            text-decoration: none;
            transition: background-color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                        color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                        border-color 300ms cubic-bezier(0.16, 1, 0.3, 1);
          }

          .ev-register-btn:hover {
            background: #183A37;
            color: #F5F4F1;
            border-color: #183A37;
          }

          @media (max-width: 640px) {
            .ev-top-bar {
              flex-direction: column;
              align-items: flex-start;
              gap: 16px;
            }
            .ev-register-btn {
              width: 100%;
            }
          }

          /* Event details read as a ruled line of facts, not three boxes. */
          .ev-facts {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(22px, 3vw, 44px);
            border-top: 2px solid var(--pg-rule);
            padding-top: 24px;
            margin-bottom: clamp(32px, 4vw, 48px);
          }

          .ev-fact {
            display: flex;
            flex-direction: column;
            gap: 8px;
            min-width: 0;
            padding-left: clamp(16px, 2vw, 28px);
            border-left: 1px solid var(--pg-hair);
          }

          .ev-fact:first-child {
            padding-left: 0;
            border-left: none;
          }

          @media (max-width: 760px) {
            .ev-facts { grid-template-columns: 1fr; gap: 0; }
            .ev-fact {
              padding: 18px 0 0;
              border-left: none;
              border-top: 1px solid var(--pg-hair);
            }
            .ev-fact:first-child { border-top: none; padding-top: 2px; }
          }

          .ev-fact-label {
            font: 700 10.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .ev-fact-value {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: -0.02em;
            color: var(--pg-heading);
          }

          .ev-fact-note {
            font-size: 13.5px;
            line-height: 1.55;
            color: var(--pg-body);
          }

          .ev-schedule {
            border-top: 1px solid var(--pg-hair);
          }

          .ev-slot {
            display: grid;
            grid-template-columns: 110px 190px 1fr;
            gap: 20px;
            padding: 16px 0;
            border-bottom: 1px solid var(--pg-hair);
            align-items: baseline;
          }

          @media (max-width: 760px) {
            .ev-slot { grid-template-columns: 90px 1fr; gap: 6px 14px; }
            .ev-detail { grid-column: 2; }
          }

          .ev-detail {
            font-size: 14.5px;
            line-height: 1.55;
            color: var(--pg-body);
          }

          @media (max-width: 520px) {
            .ev-slot { grid-template-columns: 90px 1fr; gap: 14px; }
          }

          .ev-time {
            font: 700 13px/1.4 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.06em;
            color: var(--gold-text);
            font-variant-numeric: tabular-nums;
          }

          .ev-what {
            font-size: 15.5px;
            line-height: 1.5;
            color: var(--pg-heading);
          }
        `}</style>

        <div className="ev-top-bar">
          <p className="ev-headline">{E.subtitle}</p>
          {E.lumaUrl && (
            <a
              href={E.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-register-btn"
            >
              <span>Register on Luma</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <div className="ev-facts">
          <div className="ev-fact">
            <span className="ev-fact-label">Date</span>
            <span className="ev-fact-value">{E.date}</span>
          </div>
          <div className="ev-fact">
            <span className="ev-fact-label">Place</span>
            <span className="ev-fact-value">{E.city}</span>
            <span className="ev-fact-note">{E.venueNote}</span>
          </div>
          <div className="ev-fact">
            <span className="ev-fact-label">Room size</span>
            <span className="ev-fact-value">80 people at most</span>
            <span className="ev-fact-note">Fifty founders, ten panellists, twenty guests and crew.</span>
          </div>
        </div>

        <div className="ev-schedule">
          {E.schedule.map((s) => (
            <div key={s.time} className="ev-slot">
              <span className="ev-time">{s.time}</span>
              <span className="ev-what">{s.what}</span>
              <span className="ev-detail">{s.detail}</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        ground="warm"
        eyebrow="Who is in the room"
        title="One evening, built around the founders in the room."
      >
        <style>{`
          .ev-expect {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(24px, 3.5vw, 44px);
          }

          @media (max-width: 860px) {
            .ev-expect { grid-template-columns: 1fr; gap: 26px; }
          }

          .ev-card {
            display: flex;
            flex-direction: column;
            gap: 11px;
            padding-top: 22px;
            border-top: 2px solid var(--pg-rule);
            min-width: 0;
          }

          .ev-count {
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(34px, 3.6vw, 46px);
            font-weight: 700;
            line-height: 1;
            letter-spacing: -0.04em;
            color: var(--gold-text);
            font-variant-numeric: tabular-nums;
          }

          .ev-spirit {
            margin-top: clamp(34px, 4.5vw, 52px);
            padding-top: 28px;
            border-top: 1px solid var(--pg-hair);
          }

          .ev-spirit-title {
            margin: 0 0 14px;
            font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .ev-spirit-list {
            margin: 0;
            padding: 0;
            list-style: none;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px 36px;
            max-width: 860px;
          }

          @media (max-width: 700px) {
            .ev-spirit-list { grid-template-columns: 1fr; }
          }

          .ev-spirit-list li {
            position: relative;
            padding-left: 18px;
            font-size: 15.5px;
            line-height: 1.6;
            color: var(--pg-body);
          }

          .ev-spirit-list li::before {
            content: '';
            position: absolute;
            left: 0;
            top: 10px;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #B8933F;
          }

          .ev-card h3 {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.28;
            letter-spacing: -0.02em;
            color: var(--pg-heading);
          }

          .ev-card p {
            margin: 0;
            font-size: 15px;
            line-height: 1.62;
            color: var(--pg-body);
          }

          .ev-aside {
            margin: clamp(34px, 4.5vw, 52px) 0 0;
            padding: 22px 26px;
            background: var(--pg-card);
            border-left: 3px solid #B8933F;
            border-radius: 0 3px 3px 0;
            max-width: 760px;
          }

          .ev-aside p {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.64;
            color: var(--pg-body);
          }
        `}</style>

        <div className="ev-expect">
          {E.room.map((c) => (
            <article key={c.who} className="ev-card">
              <span className="ev-count">{c.count}</span>
              <h3>{c.who}</h3>
              <p>{c.detail}</p>
            </article>
          ))}
        </div>

        <div className="ev-spirit">
          <h3 className="ev-spirit-title">The spirit of the room</h3>
          <ul className="ev-spirit-list">
            {E.spirit.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="ev-aside">
          <p>
            A note for founders: the Founders Buffet is not a route into the studio. Venture intake reopens in
            January 2027, and attending does not change that. Come for the room, the questions and the people.
          </p>
        </div>
      </PageSection>

      <ClosingCTA
        eyebrow="The Founders Buffet"
        title="Want to be in the room?"
        body="Tell us who you are and how you would like to take part, as a guest, a panel nominee or a partner. We will come back to you directly."
        primaryHref={E.lumaUrl}
        primaryLabel="Register on Luma"
        secondaryHref="/contact?topic=partner"
        secondaryLabel="Get in touch about the event"
      />
    </main>
  );
}
