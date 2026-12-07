import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';
import { POD_SKILLS } from '../../lib/studio-content.mjs';

export const metadata = pageMetadata({
  title: 'Builders Network',
  description:
    'Join the Ighodalo Labs Builders Network. Bring hands on capability to real ventures, work inside Venture Pods, and learn how meaningful contribution can earn equity from a builder equity pool.',
  path: '/builders'
});

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Join the network',
    body: 'Tell us what you do and the kind of work you want to be close to. Joining is not an application for employment with Ighodalo Labs.'
  },
  {
    num: '02',
    title: 'Get matched to a venture',
    body: 'When a venture needs what you bring, we may invite you into its Venture Pod. Pods are shaped around the constraint in front of the company, so the composition changes with the work.'
  },
  {
    num: '03',
    title: 'Do the work in the open',
    body: 'You build alongside the founder, who keeps leading the company. Real ventures are where builders develop real judgement.'
  },
  {
    num: '04',
    title: 'Earn a share of what you build',
    body: 'Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool, much like an employee share option pool. Meaningful contribution to a venture can earn you equity in it, agreed in writing with that venture.'
  }
];

export default function Builders() {
  return (
    <main id="main">
      <PageIntro eyebrow="Builders Network" title="Value creators share in the value they help create.">
        <p>
          The Builders Network is how Ighodalo Labs assembles capability around a company. Bring hands on
          skill, work inside real ventures, and pair stipends or paid sprint work with the chance to earn
          equity through meaningful contribution.
        </p>
      </PageIntro>

      <PageSection
        ground="milk"
        eyebrow="How it works"
        title="From joining the network to owning part of what you build."
        lead="Four steps, in the order they actually happen."
      >
        <style>{`
          .bn-steps {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: clamp(22px, 3vw, 40px);
          }

          @media (max-width: 960px) {
            .bn-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }

          @media (max-width: 560px) {
            .bn-steps { grid-template-columns: 1fr; }
          }

          .bn-step {
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding-top: 22px;
            border-top: 2px solid var(--pg-rule);
            min-width: 0;
          }

          .bn-step-num {
            font: 700 11px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            color: var(--gold-text);
          }

          .bn-step-title {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 19px;
            font-weight: 700;
            line-height: 1.26;
            letter-spacing: -0.02em;
            color: var(--pg-heading);
          }

          .bn-step-body {
            margin: 0;
            font-size: 15px;
            line-height: 1.62;
            color: var(--pg-body);
          }
        `}</style>

        <div className="bn-steps">
          {HOW_IT_WORKS.map((s) => (
            <article key={s.num} className="bn-step">
              <span className="bn-step-num">{s.num}</span>
              <h3 className="bn-step-title">{s.title}</h3>
              <p className="bn-step-body">{s.body}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection
        ground="warm"
        eyebrow="What we look for"
        title="Twelve capabilities, drawn as each venture needs them."
        lead="A Venture Pod is multidisciplinary. You do not need to cover all of it. You need to be genuinely good at some of it."
      >
        <style>{`
          /* A list of twelve words is a list, not a spreadsheet. Same
             treatment as the capability set on the ventures page. */
          .bn-skills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .bn-skill {
            background: var(--pg-card);
            border: 1px solid var(--pg-hair);
            border-radius: 3px;
            padding: 9px 13px;
            font: 600 13px/1.3 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.02em;
            color: var(--pg-heading);
          }

          .bn-roles {
            margin-top: clamp(36px, 4.5vw, 56px);
            padding-top: 28px;
            border-top: 1px solid var(--pg-hair);
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: clamp(24px, 4vw, 48px);
          }

          @media (max-width: 760px) {
            .bn-roles { grid-template-columns: 1fr; gap: 26px; }
          }

          .bn-roles h3 {
            margin: 0 0 10px;
            font: 700 11.5px/1 'Space Grotesk', monospace, sans-serif;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--gold-text);
          }

          .bn-roles p {
            margin: 0;
            font-size: 15.5px;
            line-height: 1.64;
            color: var(--pg-body);
          }
        `}</style>

        <div className="bn-skills">
          {POD_SKILLS.map((s) => (
            <span key={s} className="bn-skill">{s}</span>
          ))}
        </div>

        <div className="bn-roles">
          <div>
            <h3>Builder</h3>
            <p>
              Hands on execution inside a Venture Pod. You are matched to ventures where your capability fits
              the constraint the company is working against.
            </p>
          </div>
          <div>
            <h3>Venture Architect</h3>
            <p>
              An appointed role within the network. Experienced builders may be invited to serve, taking a
              wider view across a venture rather than a single discipline.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection
        ground="milk"
        eyebrow="Equity, plainly"
        title="Where builder ownership actually comes from."
        lead="This is the part people most often ask about, so here it is without the hedging."
      >
        <style>{`
          /* Three facts, read across. The columns were right; the box
             around them was what made it look like a table. A strong top
             rule and hairline dividers instead, as on the home page. */
          .bn-facts {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: clamp(22px, 3vw, 44px);
            border-top: 2px solid var(--pg-rule);
            padding-top: 26px;
          }

          .bn-fact {
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-width: 0;
            padding-left: clamp(16px, 2vw, 30px);
            border-left: 1px solid var(--pg-hair);
          }

          .bn-fact:first-child {
            padding-left: 0;
            border-left: none;
          }

          @media (max-width: 860px) {
            .bn-facts { grid-template-columns: 1fr; gap: 0; }
            .bn-fact {
              padding: 22px 0 0;
              border-left: none;
              border-top: 1px solid var(--pg-hair);
            }
            .bn-fact:first-child { border-top: none; padding-top: 4px; }
          }

          .bn-fact h3 {
            margin: 0;
            font-family: 'Hanken Grotesk', -apple-system, sans-serif;
            font-size: 18px;
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: -0.02em;
            color: var(--pg-heading);
          }

          .bn-fact p {
            margin: 0;
            font-size: 15px;
            line-height: 1.62;
            color: var(--pg-body);
          }
        `}</style>

        <div className="bn-facts">
          <article className="bn-fact">
            <h3>It comes from each venture, not from Labs.</h3>
            <p>
              Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool, much like an
              employee share option pool. Meaningful contribution to a venture can earn you equity in it,
              agreed in writing directly with that venture.
            </p>
          </article>
          <article className="bn-fact">
            <h3>It is earned, not granted on joining.</h3>
            <p>
              Joining the Builders Network or a project does not automatically grant equity and is not
              employment. Ownership is earned over time through real, measurable contribution, sitting
              alongside stipends or paid sprint work where available.
            </p>
          </article>
          <article className="bn-fact">
            <h3>Studio equity, agreed per venture.</h3>
            <p>
              Ighodalo Labs takes limited equity depending on the venture stage and the level of support,
              agreed directly with each venture. Founders pay no traditional consulting fees.
            </p>
          </article>
        </div>
      </PageSection>

      <ClosingCTA
        eyebrow="Open now"
        title="Join the Builders Network."
        body="Builder intake is open today, ahead of the January 2027 launch. Tell us what you bring and we will match you to the ventures that need it."
        primaryHref="/apply/start?path=builder"
        primaryLabel="Join the Builders Network"
      />
    </main>
  );
}
