import Image from 'next/image';
import { IconLead, IconBuild, IconGuide, IconEvidence, IllusPod, IllusNetwork, IllusGraduate } from './StudioIcons';

function Rail({ num, label }) {
  return (
    <div className="ig-rail" data-anim="rise">
      <span className="ig-num">{num}</span>
      <span className="ig-label">{label}</span>
      <span className="ig-rule" aria-hidden="true" />
    </div>
  );
}

/* ------------------------------------------------------- 01 why we build */
export function WhyWeBuild() {
  return (
    <section
      className="ig ig-sec ig-on-forest-deep pat pat-dark pat-foot bridge-from bridge-from-forest-deep"
      aria-label="Why we build"
    >
      <div className="ig-shell sv-anchor-grid">
        <div>
          <p className="ig-micro sv-anchor-k" data-anim="rise">Why we build</p>
          <h2 className="sv-anchor" data-anim="split">
            Companies create opportunities. Opportunities create choices.{' '}
            <span className="ig-gold">People deserve the dignity of choice.</span>
          </h2>
          <p className="sv-anchor-note" data-anim="rise">
            Ideas are common. Talent is everywhere. Capital is available. Execution is rare.
            Ighodalo Labs exists to close that gap.
          </p>
        </div>

        <figure className="sv-anchor-media" data-anim="wipe">
          <Image
            src="/images/fig-city.jpg"
            alt="Lagos from the air, early morning."
            fill
            sizes="(max-width: 1080px) 100vw, 40vw"
            quality={80}
          />
        </figure>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 02 what we are */
export function WhatWeAre() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-corner bridge-from bridge-from-forest-deep"
      aria-label="What we are"
    >
      <div className="ig-shell ig-grid">
        <Rail num="01" label="What We Are" />
        <div className="sv-split">
          <div>
            <h2 className="ig-h2" data-anim="split">
              An AI-native, builders-first venture studio.
            </h2>
            <p className="ig-lead" data-anim="rise">
              We work with founders; we do not replace them. We assemble the right people,
              resources and governance around a company so execution stops being the thing
              that decides whether it survives.
            </p>
            <p className="ig-body" data-anim="rise">
              The founder stays at the centre. A Venture Pod forms around them, drawn from the
              core team and the Builders Network. Shared infrastructure sits underneath, so no
              venture rebuilds what the Studio already runs.
            </p>
          </div>

          <figure className="sv-podwrap" data-anim="draw" aria-hidden="true">
            <IllusPod />
            <ul className="sv-pod-keys">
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

/* ------------------------------------------------------ 03 builders first */
export function BuildersFirst() {
  return (
    <section className="ig ig-sec ig-on-warm-sunk" aria-label="Builders first">
      <div className="ig-shell ig-grid">
        <Rail num="02" label="Builders First" />
        <div className="sv-split">
          <div>
            <h2 className="ig-h2" data-anim="split">
              Value creators share in the value they help create.
            </h2>
            <p className="ig-lead" data-anim="rise">
              Ventures built with Ighodalo Labs are encouraged to keep a builder equity pool,
              much like an employee share option pool.
            </p>
            <p className="ig-body" data-anim="rise">
              Builders who make a meaningful contribution to a venture can earn equity from it,
              agreed in writing with that venture. When we build a company together, we all have
              a reason to make it more valuable. Joining the Builders Network is not employment.
            </p>
          </div>

          <figure className="sv-netwrap sv-netwrap-lg" data-anim="draw" aria-hidden="true">
            <IllusNetwork />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- 04 how ventures progress */
export function VenturesProgress() {
  return (
    <section
      className="ig ig-sec ig-on-forest-deep pat pat-dark pat-corner bridge-from bridge-from-warm-sunk"
      aria-label="How ventures progress"
    >
      <div className="ig-shell ig-grid">
        <Rail num="03" label="How Ventures Progress" />
        <div className="sv-split">
          <div>
            <h2 className="ig-h2" data-anim="split">Prospect. Explore. Build. Scale.</h2>
            <p className="ig-lead" data-anim="rise">
              We explore whether a venture deserves a bounded experiment, build the evidence,
              and review every active venture at least every 90 days.
            </p>
            <p className="ig-body" data-anim="rise">
              When the evidence is strong, the venture graduates to Scale and more capability
              moves into its own team.{' '}
              <span className="ig-gold">Independence is a positive outcome.</span>
            </p>
          </div>

          <figure className="sv-gradwrap" data-anim="draw" aria-hidden="true">
            <IllusGraduate />
          </figure>
        </div>
      </div>
    </section>
  );
}
