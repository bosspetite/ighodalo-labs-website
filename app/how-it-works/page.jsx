import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'How it works', description: 'How Ighodalo Labs diagnoses constraints, assembles Venture Pods, and helps companies build, ship, and scale.', path: '/how-it-works' });

const entries = ['Idea', 'Opportunity', 'Prototype', 'Product', 'Early venture', 'Existing business', 'Operating company', 'Customers or revenue'];
const capabilities = ['Founder leadership', 'Product', 'Engineering', 'Design', 'AI and data', 'Operations', 'Finance', 'Legal and governance', 'Sales and growth', 'Distribution', 'Research', 'Sector expertise'];
const stages = [
  ['Build', 'Create or strengthen the company and the capabilities it needs.'],
  ['Ship', 'Move it into a stronger, tested, operationally credible state.'],
  ['Scale', 'Graduate toward independent growth or the next appropriate institution, partner, capital provider, accelerator, or platform.']
];

export default function HowItWorks() {
  return <main id="main">
    <PageIntro eyebrow="How it works" title="We build from where the company actually is."><p>A venture may reach Ighodalo Labs as an idea, prototype, product, early venture, existing business, or operating company. We diagnose what is holding it back, then assemble the people and capabilities needed around that constraint.</p></PageIntro>
    <section className="entry-section section"><div className="shell"><div className="section-heading split-heading"><div><p className="eyebrow">Where a venture starts</p><h2>Start from the current reality.</h2></div><p>These are possible starting states, not steps in a linear lifecycle.</p></div><div className="entry-spectrum">{entries.map((item, i) => <span key={item}><b>{String(i + 1).padStart(2, '0')}</b>{item}</span>)}</div></div></section>
    <section className="how-pod-section section"><div className="shell"><div className="section-heading split-heading"><div><p className="eyebrow on-dark">Venture Pods</p><h2>Capability assembles around the work.</h2></div><p>We identify the current constraint, then bring together the people and capabilities needed to move the company forward.</p></div><div className="capability-field"><div className="capability-center"><small>The company</small><strong>Current need</strong></div>{capabilities.map(item => <span key={item}>{item}</span>)}</div><p className="field-note">A Pod uses only the capabilities the work requires.</p></div></section>
    <section className="labs-stage section"><div className="shell"><div className="section-heading"><p className="eyebrow">Build. Ship. Scale.</p><h2>A clear Studio progression.</h2><p>The destination depends on the company. Scale does not automatically mean a spinout or venture-capital raise.</p></div><div className="how-stage-list">{stages.map(([name, copy], i) => <article key={name}><span>0{i + 1}</span><h2>{name}</h2><p>{copy}</p></article>)}</div><Link className="button" href="/apply">Apply</Link></div></section>
  </main>;
}
