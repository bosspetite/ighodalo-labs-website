import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { VENTURES, POD_SKILLS, POD_EXAMPLES } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Ventures',
  description:
    'Nine ventures currently in Build with Ighodalo Labs, from premium home cleaning in Ibadan to an AI memory for companies. Founders lead. The studio builds around them.',
  path: '/ventures'
});

export default function Ventures() {
  return (
    <main id="main">
      <PageIntro eyebrow="Ventures" title="Nine companies, in Build.">
        <p>
          We are testing the system on real ventures before opening the doors wider. Founders lead their
          companies. Ighodalo Labs builds the capability around them.
        </p>
      </PageIntro>

      <PageSection
        ground="milk"
        eyebrow="The portfolio"
        title="Proof before scale."
        lead="Every venture below is in Build: capability assembled, evidence being gathered. Each one is reviewed at least every 90 days."
      >
        <style>{`
          .vg-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1px;
            background: var(--pg-hair);
            border-top: 1px solid var(--pg-hair);
            border-left: 1px solid var(--pg-hair);
          }

          @media (max-width: 1000px) {
            .vg-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }

          @media (max-width: 640px) {
            .vg-grid { grid-template-columns: 1fr; }
            .vg-summary { min-height: 0; }
          }

          .vg-card {
            background: var(--pg-card);
            padding: 0 0 32px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            min-width: 0;
          }

          /*
            Every card opens with a brand band carrying the venture name on the
            forest ground. Before this the first thing in a card was a 34px
            founder thumbnail, which read as an avatar rather than a company,
            and four of the nine had no photo at all so the rows did not match.
            The band gives all nine the same opening and leaves room for the
            real logos when they are added.
          */
          .vg-mark {
            background: var(--pg-heading);
            min-height: 92px;
            display: flex;
            align-items: center;
            padding: 20px 28px;
            margin-bottom: 8px;
          }

          .vg-mark-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: clamp(20px, 1.9vw, 25px);
            font-weight: 700;
            letter-spacing: -0.02em;
            line-height: 1.15;
            color: #F5F4F1;
          }

          .vg-body {
            padding: 0 28px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            min-width: 0;
            /* so the founder row and the details line can be pinned down */
            flex: 1;
          }

          .vg-top {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 14px;
          }

          .vg-name {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 22px;
            font-weight: 700;
            letter-spacing: -0.02em;
            line-height: 1.2;
            color: var(--pg-heading);
            min-width: 0;
          }

          .vg-stage {
            flex-shrink: 0;
            font: 700 10px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--gold-text);
            border: 1px solid rgba(184, 147, 63, 0.5);
            border-radius: 2px;
            padding: 5px 8px;
          }

          /*
            Pinned to the bottom. Summaries differ in length, so without this
            the founder rows and the details lines sat at different heights
            across a row of cards and the grid read as ragged.
          */
          .vg-founder-row {
            display: flex;
            align-items: center;
            gap: 13px;
            min-width: 0;
            margin-top: auto;
            padding-top: 16px;
            border-top: 1px solid var(--pg-hair);
          }

          /*
            This was a 56 by 56 square set to center top. The portraits are
            4 by 5, so a square box cut a quarter of the height away, and
            top aligning meant it all came off the chin while the head was
            already tight against the frame. The box now matches the picture,
            so nothing is cropped at all.
          */
          .vg-founder-photo {
            width: 56px;
            height: 70px;
            border-radius: 2px;
            object-fit: cover;
            object-position: center;
            display: block;
            flex-shrink: 0;
            filter: grayscale(1) contrast(1.04);
          }

          .vg-founder {
            margin: 0;
            font: 600 11.5px/1.3 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.09em;
            text-transform: uppercase;
            color: rgba(24, 58, 55, 0.72);
          }

          .vg-tagline {
            margin: 4px 0 0;
            font-family: 'Hanken Grotesk', Arial, sans-serif;
            font-size: 16px;
            font-weight: 600;
            line-height: 1.4;
            color: var(--pg-heading);
          }

          .vg-summary {
            margin: 0;
            font-size: 15px;
            line-height: 1.6;
            color: var(--pg-body);
            /*
              Measured on the preview: founder rows sat at 268, 280 and 292
              inside otherwise identical cards, because summaries run three or
              four lines. Reserving four lines holds every portrait on the same
              line across a row. Only above the single column breakpoint, where
              cards are full width and the copy is short.
            */
            min-height: calc(4 * 1.6em);
          }

          .vg-more {
            margin-top: auto;
            padding-top: 14px;
            border-top: 1px solid var(--pg-hair);
          }

          .vg-more-q {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            min-height: 36px;
            cursor: pointer;
            list-style: none;
            font: 600 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--gold-text);
            transition: color 200ms ease;
          }

          .vg-more-q::-webkit-details-marker { display: none; }
          .vg-more-q::marker { content: ''; }

          .vg-more-q:hover { color: var(--pg-heading); }

          .vg-more-q:focus-visible {
            outline: 2px solid #B8933F;
            outline-offset: 3px;
            border-radius: 2px;
          }

          .vg-sign {
            position: relative;
            flex-shrink: 0;
            width: 12px;
            height: 12px;
          }

          .vg-sign::before,
          .vg-sign::after {
            content: '';
            position: absolute;
            background: currentColor;
            transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease;
          }

          .vg-sign::before { left: 0; top: 5px; width: 12px; height: 2px; }
          .vg-sign::after { left: 5px; top: 0; width: 2px; height: 12px; }

          .vg-more[open] .vg-sign::after {
            transform: rotate(90deg);
            opacity: 0;
          }

          .vg-detail {
            margin: 12px 0 2px;
            font-size: 14px;
            line-height: 1.62;
            color: var(--pg-body);
          }

          @media (prefers-reduced-motion: no-preference) {
            .vg-more[open] .vg-detail {
              animation: vg-reveal 320ms cubic-bezier(0.16, 1, 0.3, 1);
            }
          }

          @keyframes vg-reveal {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: none; }
          }
        `}</style>

        <div className="vg-grid">
          {VENTURES.map((v) => (
            <article key={v.slug} className="vg-card">
              <div className="vg-mark">
                <h3 className="vg-mark-name">{v.name}</h3>
              </div>
              <div className="vg-body">
                <div className="vg-top">
                  <span className="vg-stage">{v.stage}</span>
                </div>
                <p className="vg-tagline">{v.tagline}</p>
                <p className="vg-summary">{v.summary}</p>
                <div className="vg-founder-row">
                  {v.founderPhoto && (
                    <img className="vg-founder-photo" src={v.founderPhoto} alt={v.founder} width="56" height="70" loading="lazy" />
                  )}
                  <p className="vg-founder">{v.founder}</p>
                </div>
              <details className="vg-more">
                <summary className="vg-more-q">
                  <span>What the studio did</span>
                  <span className="vg-sign" aria-hidden="true" />
                </summary>
                <p className="vg-detail">{v.detail}</p>
              </details>
              </div>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection
        ground="warm"
        eyebrow="How a Pod is shaped"
        title="Different company. Different constraint. Different Pod."
        lead="A Venture Pod is a multidisciplinary execution unit. Its composition changes with the work, drawing only the capabilities a company needs at that time."
      >
        <style>{`
          .vg-flow {
            border-top: 2px solid var(--pg-rule);
            margin-bottom: clamp(44px, 5vw, 64px);
          }

          /*
            This was a four column table with a header row. A table is for
            values you compare down a column. These are two short stories:
            a company, what was blocking it, what the Pod brought, what the
            goal was. They are now numbered rows, matching the step columns
            used on the home page, so the site speaks one language.
          */
          .vg-flow-row {
            display: grid;
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
            gap: clamp(20px, 3vw, 52px);
            padding: 26px 0 28px;
            border-bottom: 1px solid var(--pg-hair);
            align-items: start;
          }

          .vg-flow-num {
            font: 600 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.1em;
            color: var(--pg-body);
            opacity: 0.6;
            margin: 0 0 8px;
          }

          .vg-flow-move {
            display: flex;
            flex-direction: column;
            gap: 18px;
          }

          .vg-flow-goal-label {
            display: block;
            font: 700 10px/1.3 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--gold-text);
            margin-bottom: 6px;
          }

          @media (max-width: 860px) {
            .vg-flow-row { grid-template-columns: 1fr; gap: 16px; }
          }

          .vg-flow-venture {
            display: block;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18px;
            font-weight: 700;
            letter-spacing: -0.02em;
            color: var(--pg-heading);
          }

          .vg-flow-context {
            display: block;
            margin-top: 4px;
            font-size: 13.5px;
            line-height: 1.5;
            color: var(--pg-body);
          }

          .vg-flow-constraint,
          .vg-flow-goal {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.55;
          }

          .vg-flow-constraint { color: var(--pg-body); }

          .vg-flow-goal {
            color: var(--pg-heading);
            font-weight: 600;
          }

          /*
            The deck keeps these as two separate columns, "so we bring"
            for people and "and provide" for resources. Merging them hid
            the point that a Pod supplies what a company is short of,
            which is not always more people.
          */
          .vg-brings {
            display: flex;
            align-items: baseline;
            gap: 12px;
            flex-wrap: wrap;
          }

          .vg-brings-label {
            flex: none;
            min-width: 84px;
            font: 700 10px/1.3 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--pg-body);
            opacity: 0.72;
          }

          .vg-chips-res li {
            border-style: dashed;
          }

          .vg-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            list-style: none;
            margin: 0;
            padding: 0;
          }

          .vg-chips li {
            padding: 6px 11px;
            border: 1px solid rgba(24, 58, 55, 0.22);
            border-radius: 2px;
            background: var(--pg-card);
            font: 600 12px/1 'Space Grotesk', monospace, sans-serif;
            color: var(--pg-heading);
          }

          .vg-flow-note {
            margin: 14px 0 0;
            font: 600 10.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: rgba(24, 58, 55, 0.7);
          }

          .vg-pool-tag {
            display: block;
            margin-bottom: 16px;
            font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          /*
            Twelve words in twelve bordered rectangles read as a spreadsheet,
            not a capability set. They are a list, so they are set as a list:
            tags that wrap, sized by their own content rather than forced into
            equal cells. Reference studios present capability sets this way.
          */
          .vg-skills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .vg-skill {
            background: var(--pg-card);
            border: 1px solid var(--pg-hair);
            border-radius: 3px;
            padding: 9px 13px;
            font: 600 13px/1.3 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.02em;
            color: var(--pg-heading);
          }

          .vg-note {
            margin: 26px 0 0;
            font-size: 15px;
            line-height: 1.62;
            color: var(--pg-body);
            max-width: 720px;
          }
        `}</style>

        {/* constraint -> capability -> goal, the way a Pod is actually assembled */}
        <div className="vg-flow">
          {POD_EXAMPLES.map((e, i) => (
            <div key={e.venture} className="vg-flow-row">
              <div className="vg-flow-cell">
                <p className="vg-flow-num">{String(i + 1).padStart(2, '0')}</p>
                <strong className="vg-flow-venture">{e.venture}</strong>
                <span className="vg-flow-context">{e.context}</span>
              </div>
              <div className="vg-flow-cell vg-flow-move">
                <p className="vg-flow-constraint">{e.constraint}</p>
                <div className="vg-brings">
                  <span className="vg-brings-label">So we bring</span>
                  <ul className="vg-chips">
                    {e.brings.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="vg-brings">
                  <span className="vg-brings-label">And provide</span>
                  <ul className="vg-chips vg-chips-res">
                    {e.provides.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <p className="vg-flow-goal">
                  <span className="vg-flow-goal-label">The goal</span>
                  {e.goal}
                </p>
              </div>
            </div>
          ))}
          <p className="vg-flow-note">Illustrative.</p>
        </div>

        <div className="vg-pool">
          <span className="vg-pool-tag">Drawn from twelve capabilities</span>
          <div className="vg-skills">
            {POD_SKILLS.map((s) => (
              <span key={s} className="vg-skill">{s}</span>
            ))}
          </div>
          <p className="vg-note">
            Pods also bring resources, not only people: equipment, ad budget, print and software, where that is
            what the company is actually short of.
          </p>
        </div>
      </PageSection>

      <ClosingCTA
        eyebrow="The next company"
        title="Think your company belongs here?"
        body="Founder intake reopens in January 2027. Register your interest now and we will be in touch when it opens."
      />
    </main>
  );
}
