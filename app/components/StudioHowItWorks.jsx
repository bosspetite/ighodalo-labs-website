import Link from 'next/link';
import Image from 'next/image';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';
import {
  IconReach, IconDecision, IconBuild, IconLeverage, IconEvidence,
  IconShape, IconGuide, IconLead, IconHold, IconPartner
} from './StudioIcons';
import Journey from './StudioJourney';

function Rail({ num, label }) {
  return (
    <div className="ig-rail" data-anim="rise">
      <span className="ig-num">{num}</span>
      <span className="ig-label">{label}</span>
      <span className="ig-rule" aria-hidden="true" />
    </div>
  );
}

/* ------------------------------------------------------- 01 the journey */
export function TheJourney() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-corner bridge-from bridge-from-forest-deep"
      aria-label="The journey"
    >
      <div className="ig-shell ig-grid">
        <Rail num="01" label="The Journey" />
        <div>
          <h2 className="ig-h2" data-anim="split">Start from where you are.</h2>
          <p className="ig-lead" data-anim="rise">
            Seven starting points, one path. The work changes with the starting
            point. The direction does not.
          </p>

          <Journey />

          <div className="ig-cta-row" data-anim="rise">
            <Link href="/apply/start?path=founder" className="ig-ghost">
              <span>Tell us where you are</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- 02 the progression */
const STAGES = [
  ['01', 'Prospect', 'Meet the company.', 'We get to know founders, ideas, products and businesses that could join the Studio.', 'A shared picture', IconReach],
  ['02', 'Explore', 'Find the biggest uncertainty.', 'A short diagnosis of the customer, the evidence so far and what the venture needs. It ends with a decision to build or to stop.', 'A decision to build', IconDecision],
  ['03', 'Build', 'Turn the constraint into the work.', 'Assemble the people, product and systems the venture needs, and run experiments that produce evidence.', 'Evidence', IconBuild],
  ['04', 'Scale', 'Grow what is working.', 'The venture graduates and grows under its own team, through the route that fits.', 'A more independent company', IconLeverage]
];

export function Progression() {
  return (
    <section className="ig ig-sec ig-on-warm-sunk" aria-label="How ventures progress">
      <div className="ig-shell ig-grid">
        <Rail num="02" label="The Progression" />
        <div>
          <h2 className="ig-h2" data-anim="split">Prospect. Explore. Build. Scale.</h2>
          <p className="ig-lead" data-anim="rise">
            Four stations. Each one ends in something you can hold.
          </p>

          <div className="sv-stages sv-stages-tall" data-stagger>
            {STAGES.map(([n, title, line, body, outcome, Icon]) => (
              <article className="sv-stage" key={n}>
                <span className="sv-stage-ic"><Icon /></span>
                <span className="sv-stage-n">{n}</span>
                <h3 className="sv-stage-t">{title}</h3>
                <p className="sv-stage-l">{line}</p>
                <p className="sv-stage-b">{body}</p>
                <span className="sv-stage-o">{outcome}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 03 the review */
export function Review() {
  return (
    <section
      className="ig ig-sec ig-on-forest-deep pat pat-dark pat-foot bridge-from bridge-from-warm-sunk"
      aria-label="The review"
    >
      <div className="ig-shell sv-anchor-grid">
        <div>
          <p className="ig-micro sv-anchor-k" data-anim="rise">Every 90 days</p>
          <h2 className="sv-anchor" data-anim="split">
            Evidence decides what happens next.{' '}
            <span className="ig-gold">Not opinion.</span>
          </h2>
          <ul className="sv-decisions" data-stagger>
            <li><span className="ic"><IconLeverage /></span>Ship it to Scale</li>
            <li><span className="ic"><IconShape /></span>Iterate with a new target</li>
            <li><span className="ic"><IconHold /></span>Stop active support for that thesis</li>
          </ul>
          <p className="sv-anchor-note" data-anim="rise">
            Stopping applies to the thesis, not the founder.
          </p>
        </div>

        <figure className="sv-anchor-media" data-anim="wipe">
          <Image
            src="/images/fig-focus.jpg"
            alt="A builder reviewing work on screen."
            fill
            sizes="(max-width: 1080px) 100vw, 40vw"
            quality={80}
          />
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ 04 what we bring */
const CAPABILITY = [
  [IconLead, 'The founder', 'Insight, conviction and accountability. They lead the venture throughout.'],
  [IconBuild, 'A Venture Pod', 'The people a venture needs at that moment, drawn from the core team and the Builders Network.'],
  [IconGuide, 'Venture Architects', 'Experienced members of the Builders Network, invited by Ighodalo Labs to guide ventures.'],
  [IconEvidence, 'Shared infrastructure', 'The systems, tooling and operating practice every venture would otherwise rebuild alone.']
];

export function WhatWeBring() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-corner-left bridge-from bridge-from-forest-deep"
      aria-label="What we bring"
    >
      <div className="ig-shell ig-grid">
        <Rail num="03" label="What We Bring" />
        <div>
          <h2 className="ig-h2" data-anim="split">Capability, assembled around the work.</h2>
          <p className="ig-lead" data-anim="rise">
            Not a fixed team. What the venture needs, when it needs it.
          </p>

          <div className="sv-split">
            <div className="ig-rows" data-stagger>
              {CAPABILITY.map(([Icon, title, sub]) => (
                <div className="ig-row ig-row-2" key={title}>
                  <span className="ric"><Icon /></span>
                  <span className="rt">
                    {title}
                    <span className="rs">{sub}</span>
                  </span>
                </div>
              ))}
            </div>

            <figure className="ig-card-dark sv-people-media" data-anim="wipe">
              <div className="ig-figure">
                <Image
                  src="/images/fig-pair.jpg"
                  alt="Two builders working through a problem at a laptop."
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
    </section>
  );
}

/* ----------------------------------------------------------- the close */
export function PageCTA({ num = '04', label = 'Build With Us', heading, children }) {
  const mode = getIntakeMode();
  const modeCopy = INTAKE_MODE_COPY[mode];

  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-sides bridge-from bridge-from-warm"
      aria-label="Build with us"
    >
      <div className="ig-shell ig-grid">
        <Rail num={num} label={label} />
        <div>
          <h2 className="ig-h2" data-anim="split">{heading || 'Build with us.'}</h2>
          {children && <p className="ig-lead" data-anim="rise">{children}</p>}

          <div className="ig-paths ig-paths-3" data-stagger>
            <div className="ig-path">
              <span className="pic"><IconLead /></span>
              <span className="pstat">01 / For founders</span>
              <h3>Bring your venture.</h3>
              <p>We assemble the capability around your company. You lead it, and you pay nothing.</p>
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
                Builders who make a meaningful contribution can earn equity in the ventures they
                help build. Joining is not employment.
              </p>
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
                Institutions can back the Studio through an annual sponsorship. It is not an
                equity investment.
              </p>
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
