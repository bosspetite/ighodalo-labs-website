import Link from 'next/link';
import Image from 'next/image';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';
import {
  IconBuild, IconLead, IconGuide, IconReach, IconDecision,
  IconLeverage, IconEvidence, IconPartner, IconShape,
  IllusPod, IllusLoop, IllusNetwork
} from './StudioIcons';

function Rail({ num, label }) {
  return (
    <div className="ig-rail" data-anim="rise">
      <span className="ig-num">{num}</span>
      <span className="ig-label">{label}</span>
      <span className="ig-rule" aria-hidden="true" />
    </div>
  );
}

/* ----------------------------------------------------- 01 What we do */
export function WhatWeDo() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-corner bridge-from bridge-from-forest-deep"
      aria-label="What we do"
    >
      <div className="ig-shell ig-grid">
        <Rail num="01" label="What We Do" />
        <div className="sv-split">
          <div>
            <h2 className="ig-h2" data-anim="split">
              We work with founders to build companies. We do not replace them.
            </h2>
            <p className="ig-lead" data-anim="rise">
              We assemble the builders, expertise and infrastructure a company needs.
              The founder keeps leading it.
            </p>
            <div className="ig-cta-row" data-anim="rise">
              <Link href="/how-it-works" className="ig-ghost">
                <span>How we build</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          <figure
            className="sv-podwrap"
            data-anim="draw"
            aria-label="The founder sits at the centre of a Venture Pod, inside the studio operating system."
          >
            <IllusPod />
            <ul className="sv-pod-keys" aria-hidden="true">
              <li><i />Founder</li>
              <li><i />Venture Pod</li>
              <li><i />Operating system</li>
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- 02 How we build */
const STAGES = [
  ['01', 'Prospect', 'We get to know founders, ideas and businesses that could join the Studio.', 'A shared picture', IconReach],
  ['02', 'Explore', 'A short diagnosis of the customer and the evidence so far.', 'A decision to build', IconDecision],
  ['03', 'Build', 'Assemble the people, product and systems, and run experiments.', 'Evidence', IconBuild],
  ['04', 'Scale', 'The venture grows under its own team, through the route that fits.', 'An independent company', IconLeverage]
];

export function HowWeBuild() {
  return (
    <section className="ig ig-sec ig-on-warm-sunk" aria-label="How we build">
      <div className="ig-shell ig-grid">
        <Rail num="02" label="How We Build" />
        <div>
          <h2 className="ig-h2" data-anim="split">Prospect. Explore. Build. Scale.</h2>
          <p className="ig-lead" data-anim="rise">
            The starting point can change. The direction is forward.
          </p>

          <figure className="sv-loop" data-anim="draw" aria-hidden="true">
            <IllusLoop />
          </figure>

          <div className="sv-stages" data-stagger>
            {STAGES.map(([n, title, line, outcome, Icon]) => (
              <article className="sv-stage" key={n}>
                <span className="sv-stage-ic"><Icon /></span>
                <span className="sv-stage-n">{n}</span>
                <h3 className="sv-stage-t">{title}</h3>
                <p className="sv-stage-l">{line}</p>
                <span className="sv-stage-o">{outcome}</span>
              </article>
            ))}
          </div>

          <div className="sv-review" data-anim="rise">
            <span className="sv-review-ic"><IconEvidence /></span>
            <p>
              <span className="k">The review</span>
              Every active venture gets an evidence review at least every 90 days. The review
              decides one of three things: ship it to Scale, iterate with a new target, or stop
              active support for that thesis. Stopping applies to the thesis, not the founder.
            </p>
          </div>

          <p className="sv-close" data-anim="rise">
            You lead throughout. We help build the company&rsquo;s capacity to stand on its own.
          </p>

          <div className="ig-cta-row" data-anim="rise">
            <Link href="/how-it-works" className="ig-ghost">
              <span>See the full process</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------- 03 People and leverage */
const ROLES = [
  [IconLead, 'Founders', 'Insight, conviction and accountability. They lead the venture throughout.', 'Lead'],
  [IconBuild, 'Builders', 'Hands-on capability across product, engineering, design, AI, data, growth, operations, finance, legal, research and sales.', 'Build'],
  [IconGuide, 'Venture Architects', 'Experienced members of the Builders Network, invited by Ighodalo Labs to guide ventures.', 'Guide']
];

export function People() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-corner-left bridge-from bridge-from-warm-sunk"
      aria-label="People and leverage"
    >
      <div className="ig-shell ig-grid">
        <Rail num="03" label="People and Leverage" />
        <div>
          <h2 className="ig-h2" data-anim="split">Companies are built by people.</h2>
          <p className="ig-lead" data-anim="rise">
            A lean core, plus the Builders Network.{' '}
            <span className="sv-emph">
              Builders who make a meaningful contribution can earn equity in the ventures they
              help build.
            </span>{' '}
            Agreed in writing with the venture. Joining is not employment.
          </p>

          <div className="sv-split">
            <div className="ig-rows" data-stagger>
              {ROLES.map(([Icon, title, sub, meta]) => (
                <div className="ig-row" key={title}>
                  <span className="ric"><Icon /></span>
                  <span className="rt">
                    {title}
                    <span className="rs">{sub}</span>
                  </span>
                  <span className="rmeta">{meta}</span>
                </div>
              ))}
            </div>

            <div className="sv-people-aside">
              <figure className="sv-netwrap" data-anim="draw" aria-hidden="true">
                <IllusNetwork />
              </figure>
              <figure className="ig-card-dark sv-people-media" data-anim="wipe">
                <div className="ig-figure">
                  <Image
                    src="/images/fig-team.jpg"
                    alt="A working session in progress, laptops and notes on the table."
                    fill
                    sizes="(max-width: 1080px) 100vw, 40vw"
                    quality={80}
                  />
                </div>
                <figcaption className="ig-figcap">
                  Value creators share in the value they help create
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- the mission band */
export function Dignity() {
  return (
    <section
      className="ig ig-sec ig-on-forest-deep pat pat-dark pat-foot bridge-from bridge-from-warm"
      aria-label="Economic dignity"
    >
      <div className="ig-shell sv-anchor-grid">
        <div>
          <p className="ig-micro sv-anchor-k" data-anim="rise">Why we build</p>
          <h2 className="sv-anchor" data-anim="split">
            Companies create opportunities. Opportunities create choices.{' '}
            <span className="ig-gold">People deserve the dignity of choice.</span>
          </h2>
          <div className="ig-cta-row" data-anim="rise">
            <Link href="/about" className="ig-ghost">
              <span>Our origin and ethos</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <figure className="sv-anchor-media" data-anim="wipe">
          <Image
            src="/images/fig-city.jpg"
            alt="Lagos from the air, early morning."
            fill
            sizes="(max-width: 1080px) 100vw, 40vw"
            quality={80}
            data-parallax="5"
          />
        </figure>
      </div>
    </section>
  );
}

/* --------------------------------------------------- 04 Participate */
export function Participate() {
  const mode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[mode];
  const prelaunch = mode === 'prelaunch';

  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-sides bridge-from bridge-from-forest-deep"
      aria-label="Participate"
    >
      <div className="ig-shell ig-grid">
        <Rail num="04" label="Participate" />
        <div>
          <h2 className="ig-h2" data-anim="split">Build with us.</h2>

          <div className="ig-paths" data-stagger>
            <div className="ig-path">
              <span className="pic"><IconLead /></span>
              <span className="pstat">01 / For founders</span>
              <h3>Bring your venture.</h3>
              <p>
                Bring insight, conviction and accountability. We assemble the capability around
                your company. You lead it, and you pay nothing.
              </p>
              <span className="pnote">
                {prelaunch
                  ? 'Opens January 2027. Registering interest does not reserve a place or guarantee admission.'
                  : 'We review on a rolling basis.'}
              </span>
              <Link href="/apply/start?path=founder" className="ig-ghost">
                <span>{modeCopy.founderCTA}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="ig-path">
              <span className="pic"><IconShape /></span>
              <span className="pstat">02 / For builders</span>
              <h3>Join the Builders Network.</h3>
              <p>
                Bring hands-on capability in product, engineering, design, AI, data, growth,
                operations, finance, legal, research or sales. When a venture needs what you
                bring, we may invite you into its Venture Pod. Builders who make a meaningful
                contribution can earn equity in the ventures they help build.
              </p>
              <span className="pnote">
                Joining is not employment and does not guarantee work.
              </span>
              <Link href="/apply/start?path=builder" className="ig-ghost">
                <span>Join the Builders Network</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="ig-path">
              <span className="pic"><IconPartner /></span>
              <span className="pstat">03 / For institutions</span>
              <h3>Partner with Ighodalo Labs.</h3>
              <p>
                Banks, companies, foundations and ecosystem organisations can partner with us
                through an annual sponsorship of the Studio. It is not an equity investment and
                does not buy venture outcomes.
              </p>
              <span className="pnote">
                Tell us about your organisation and we will share how partnering with us works.
              </span>
              <Link href="/contact?topic=partner" className="ig-ghost">
                <span>Partner with us</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
