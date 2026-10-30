import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { CORE_TEAM, BUILDERS } from '../../lib/studio-content.mjs';

const ORDERED_BUILDERS = [
  ...BUILDERS.filter((b) => b.photo),
  ...BUILDERS.filter((b) => !b.photo)
];

export const metadata = pageMetadata({
  title: 'Team',
  description:
    'A lean core plus the Builders Network. Desmond Aghughu leads Ighodalo Labs as Studio Lead. Everyone else supports through the Builders Network, matched to what each venture needs.',
  path: '/team'
});

export default function Team() {
  return (
    <main id="main">
      <PageIntro eyebrow="Team" title="A lean core, plus the Builders Network.">
        <p>
          Today the core team is one person. Everyone else supports through the Builders Network, matched to
          what each venture needs. We grow the core only as real capacity grows.
        </p>
      </PageIntro>

      <PageSection
        ground="milk"
        tight
        eyebrow="The core"
        title="Who runs the studio."
        lead="One person, deliberately. The core grows only when there is real capacity to support more ventures well, not before."
      >
        <style>{`
          .tm-core {
            display: grid;
            grid-template-columns: 260px 1fr;
            gap: clamp(24px, 4vw, 48px);
            align-items: start;
            padding-top: 4px;
          }

          @media (max-width: 640px) {
            .tm-core { grid-template-columns: 1fr; gap: 24px; }
            .tm-avatar { width: 100%; height: auto; aspect-ratio: 4 / 5; }
          }

          .tm-avatar-img {
            object-fit: cover;
            display: block;
          }

          /*
            Square until 30 Oct, which cut a quarter off a 4 by 5 portrait and
            took the top of the head with it. Now the same 4 by 5 as the
            builder badges below, so the whole picture shows.
          */
          .tm-avatar {
            width: 260px;
            height: 325px;
            border-radius: 2px;
            background: #183A37;
            color: #C9A54E;
            display: flex;
            align-items: center;
            justify-content: center;
            font: 700 68px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.04em;
          }

          .tm-core-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(26px, 2.8vw, 34px);
            font-weight: 700;
            letter-spacing: -0.025em;
            color: var(--pg-heading);
          }

          .tm-core-role {
            margin: 8px 0 0;
            font: 700 12px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .tm-core-bio {
            margin: 18px 0 0;
            max-width: 560px;
            font-size: 16px;
            line-height: 1.65;
            color: var(--pg-body);
          }

          .tm-split {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: clamp(24px, 4vw, 48px);
            margin-top: clamp(40px, 5vw, 60px);
            padding-top: 28px;
            border-top: 1px solid var(--pg-hair);
          }

          @media (max-width: 760px) {
            .tm-split { grid-template-columns: 1fr; gap: 24px; }
          }

          .tm-split h3 {
            margin: 0 0 10px;
            font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .tm-split p {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.64;
            color: var(--pg-body);
          }
        `}</style>

        {CORE_TEAM.map((p) => (
          <div key={p.name} className="tm-core">
            {p.photo ? (
                <img className="tm-avatar tm-avatar-img" src={p.photo} alt={p.name} width="260" height="325" loading="eager" />
            ) : (
              <div className="tm-avatar" aria-hidden="true">{p.initials}</div>
            )}
            <div>
              <h3 className="tm-core-name">{p.name}</h3>
              <p className="tm-core-role">{p.role}</p>
              <p className="tm-core-bio">{p.bio}</p>
            </div>
          </div>
        ))}

        <div className="tm-split">
          <div>
            <h3>The core owns</h3>
            <p>Standards, coordination, shared infrastructure, governance support and venture reviews.</p>
          </div>
          <div>
            <h3>The Builders Network brings</h3>
            <p>Specialist execution for each venture, matched to the constraint in front of it.</p>
          </div>
        </div>
      </PageSection>

      <PageSection
        ground="warm"
        tight
        eyebrow="Builders"
        title="Some of the builders working with us."
        lead="Real ventures are where builders develop real judgement. The network is open now."
      >
        <style>{`
          /*
            Six across, matching the Company Profile builder slide. Six columns
            makes each portrait wider than the old four column grid did, and
            still puts eleven people in two rows instead of three, so the
            section is both bigger and shorter.
          */
          .tm-grid {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: clamp(26px, 2.6vw, 34px) clamp(14px, 1.6vw, 22px);
          }

          @media (max-width: 1180px) {
            .tm-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          }

          @media (max-width: 860px) {
            .tm-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          }

          @media (max-width: 560px) {
            .tm-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 20px 14px;
            }

            .tm-builder { gap: 9px; padding-top: 12px; }

            .tm-builder-name { font-size: 15px; }

            .tm-builder-role {
              font-size: 12.5px;
              min-height: calc(2 * 1.45em);
            }
          }

          /*
            No card around each builder. Eleven people in a four column grid
            always leaves one empty slot, and a boxed grid makes that slot look
            like a missing person. Without the boxes it reads as whitespace, the
            page gets shorter, and the portraits carry the section the way the
            Company Profile does.
          */
          .tm-builder {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding-top: 16px;
            border-top: 1px solid var(--pg-hair);
            min-width: 0;
          }

          /*
            center 22% used to sit here, meant to pull the crop upward. It
            never did anything: the sources were square in a 4 by 5 box, so
            the overflow was horizontal and a vertical offset had nothing to
            act on. The portraits are 4 by 5 now and fill the box exactly,
            so there is no crop to steer.
          */
          .tm-badge-img {
            object-fit: cover;
            object-position: center;
          }

          /* photo and monogram share one box so the grid stays even */
          /*
            Portrait, not square. The deck crops 4 by 5, which keeps the head
            and shoulders and makes a face read larger at the same width. The
            gold bar beneath each portrait is the deck's own device.
          */
          .tm-badge {
            display: block;
            width: 100%;
            aspect-ratio: 4 / 5;
            height: auto;
            border-radius: 2px 2px 0 0;
            background: #183A37;
            color: #C9A54E;
            flex-shrink: 0;
            border-bottom: 3px solid #B8933F;
          }

          span.tm-badge {
            display: flex;
            align-items: center;
            justify-content: center;
            background: #183A37;
            font: 600 15px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
          }

          span.tm-badge::before {
            content: attr(data-initials);
            display: flex;
            align-items: center;
            justify-content: center;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            border: 1px solid #C9A54E;
            color: #C9A54E;
          }

          .tm-builder-copy {
            min-width: 0;
          }

          .tm-builder-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16.5px;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: -0.015em;
            color: var(--pg-heading);
          }

          /*
            Roles run to one, two or three lines, so the gold bars under the
            portraits lined up but nothing below them did. Reserving two lines
            gives every row a common baseline without stretching the short ones.
          */
          .tm-builder-role {
            margin: 5px 0 0;
            font-size: 13.5px;
            line-height: 1.45;
            color: var(--pg-body);
            min-height: calc(2 * 1.45em);
          }

          .tm-join {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px 28px;
            margin-top: clamp(32px, 4vw, 48px);
            padding-top: 22px;
            border-top: 2px solid var(--pg-rule);
          }

          .tm-join p {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: -0.015em;
            color: var(--gold-text);
          }

          .tm-join-link {
            font-size: 14px;
            line-height: 1.5;
            color: var(--pg-body);
            text-decoration: underline;
            text-underline-offset: 3px;
            text-decoration-thickness: 1px;
          }

          .tm-join-link:hover,
          .tm-join-link:focus-visible {
            color: var(--pg-heading);
          }

          .tm-cta-row {
            margin-top: 34px;
            padding-top: 26px;
            border-top: 1px solid var(--pg-hair);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
          }

          .tm-cta-row p {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.6;
            color: var(--pg-body);
            max-width: 540px;
          }

          .tm-cta-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            min-height: 48px;
            padding: 14px 26px;
            background: #183A37;
            color: #F5F4F1;
            border: 1px solid #183A37;
            border-radius: 2px;
            font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            text-decoration: none;
            transition: background-color 250ms ease, color 250ms ease;
          }

          .tm-cta-link:hover {
            background: #B8933F;
            color: #102C2B;
            border-color: #B8933F;
          }
        `}</style>

        <div className="tm-grid">
          {ORDERED_BUILDERS.map((b) => (
            <article key={b.name} className="tm-builder">
              {b.photo ? (
                <img className="tm-badge tm-badge-img" src={b.photo} alt={b.name} width="200" height="250" loading="lazy" />
              ) : (
                <span className="tm-badge" data-initials={b.initials} aria-hidden="true" />
              )}
              <div className="tm-builder-copy">
                <h3 className="tm-builder-name">{b.name}</h3>
                <p className="tm-builder-role">{b.role}</p>
              </div>
            </article>
          ))}

        </div>

        {/*
          This used to sit inside the portrait grid as a twelfth cell, so it
          lined up beside faces as though it were another person. It is a
          closing line about the network, not a member of it, so it now sits
          below the grid on its own rule.
        */}
        <div className="tm-join">
          <p className="tm-join-text">Builders can join the network now.</p>
          <Link className="tm-join-link" href="/builders">
            About the Builders Network <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </PageSection>

      <ClosingCTA
        eyebrow="Build with us"
        title="Want to build real companies?"
        body="The Builders Network is open today. Bring hands on capability and we will match you to the ventures that need it."
        primaryHref="/apply/start?path=builder"
        primaryLabel="Join the Builders Network"
      />
    </main>
  );
}
