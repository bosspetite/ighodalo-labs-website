import Link from 'next/link';
import Image from 'next/image';
import { pageMetadata } from '../lib/site.mjs';
import VenturePod from './components/VenturePod';
import BuildSequence from './components/BuildSequence';
import BuildersFirst from './components/BuildersFirst';

export const metadata = pageMetadata({ title: 'We build companies', description: 'Ighodalo Labs brings founders, builders, capital, specialists, and execution together to build and strengthen companies.', path: '/' });

const stages = [
  ['Build', 'Create or strengthen what the company needs.'],
  ['Ship', 'Move it into a stronger, tested state.'],
  ['Scale', 'Prepare it for the next stage of growth.']
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-architecture" aria-hidden="true">
          <div className="plane plane-a" />
          <div className="plane plane-b" />
          <div className="plane plane-c" />
          <div className="plane plane-d" />
          <div className="gold-seam" />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow on-dark"><span /> Open for applications</p>
            <h1><span>We build</span><span>companies.</span></h1>
            <p className="hero-lead">An AI-native, builders-first venture studio bringing founders, builders, capital and AI-enabled execution together to build and grow African companies.</p>
            <p className="hero-line">AI-native. Builders-first. Venture Studio.</p>
            <div className="actions">
              <Link className="button button-light" href="/apply">Apply now</Link>
              <Link className="text-link on-dark-link" href="/how-it-works">See how it works <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="human-chapter">
        <div className="human-image"><Image src="/images/lagos-team.jpg" alt="Three Nigerian professionals reviewing work together on a laptop in Lagos" fill sizes="(max-width: 700px) 100vw, 60vw" /></div>
        <div className="human-image"><Image src="/images/lagos-team.jpg" alt="Three Nigerian professionals reviewing work together on a laptop in Lagos" fill priority sizes="(max-width: 700px) 100vw, 60vw" /></div>
        <div className="human-copy"><p className="eyebrow">Company building is human work</p><h2><span>Ideas move</span><span>when people</span><span>move together.</span></h2><p className="human-summary">Enduring companies are formed by people who stay close to the work, make decisions, test assumptions, and take responsibility for what happens next.</p></div>
      </section>

      <section className="entry-home section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Where is your venture?</p><h2>Where is your venture today?</h2></div>
          <div className="entry-rail"><span>Idea</span><span>Prototype</span><span>Early venture</span><span>Operating company</span></div>
          <Link className="text-link entry-action" href="/apply/start?path=founder">Tell us what you&apos;re building <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="pod-section section" id="venture-pods">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow on-dark">Venture Pods</p><h2>Different capabilities.<br />One shared direction.</h2></div>
            <p>We assemble the people and capabilities a company needs around the work.</p>
          </div>
          <VenturePod />
        </div>
      </section>

      <section className="model section" id="operating-model">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Our operating model</p><h2>Build. Ship. Scale.</h2></div>
          <div className="model-story"><div className="stage-list stage-list-editorial">{stages.map(([name, copy], i) => <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{copy}</p></article>)}</div><BuildSequence /></div>
          <Link className="text-link" href="/how-it-works">Explore how it works <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="track section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">Track record</p><h2>Evidence of execution.</h2></div>
          <div className="track-list">
            <article><span>Business systems</span><h3>An established marketplace business</h3><p>Strengthened seller onboarding and listing tools for an operating marketplace.</p></article>
            <article><span>Financial technology</span><h3>A fintech risk-management tool</h3><p>Built a practical risk product for underwriting teams.</p></article>
            <article><span>Property technology</span><h3>A property-management platform</h3><p>Built leasing and maintenance software for an external client.</p></article>
          </div>
          <div className="proof-image-row"><figure><Image src="/images/design-studio.jpg" alt="Two designers reviewing materials and iterations together" fill sizes="(max-width: 700px) 100vw, 46vw" /></figure><div><p className="eyebrow">Execution is practical</p><h3>Strategy earns its value in the work.</h3><p>We stay interested in what becomes clearer, stronger, more useful, and more operationally credible.</p></div></div>
          <div className="proof-image-row"><figure><Image src="/images/design-studio.jpg" alt="Two designers reviewing materials and iterations together" fill priority sizes="(max-width: 700px) 100vw, 46vw" /></figure><div><p className="eyebrow">Execution is practical</p><h3>Strategy earns its value in the work.</h3><p>We stay interested in what becomes clearer, stronger, more useful, and more operationally credible.</p></div></div>
        </div>
      </section>

      <BuildersFirst compact />

      <section className="closing" id="closing">
        <div className="shell closing-inner">
          <p className="eyebrow">The next company</p>
          <div className="closing-words" aria-label="Build. Ship. Scale."><span>Build.</span><span>Ship.</span><span>Scale.</span></div>
          <figure className="closing-photo"><Image src="/images/next-company-tech-team.jpg" alt="Software developers reviewing code together in a contemporary technology workspace" fill sizes="(max-width: 768px) 100vw, 34vw" /></figure>
          <figure className="closing-photo"><Image src="/images/next-company-tech-team.jpg" alt="Software developers reviewing code together in a contemporary technology workspace" fill priority sizes="(max-width: 768px) 100vw, 34vw" /></figure>
          <div className="closing-invitation"><p><span>Have something worth building</span><span>or strengthening?</span></p><Link className="button button-primary" href="/apply">Apply now</Link></div>
        </div>
      </section>
    </main>
  );
}
