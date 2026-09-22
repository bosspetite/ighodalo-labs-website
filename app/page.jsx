import Link from 'next/link';
import { pageMetadata } from '../lib/site.mjs';
import FounderSupport from './components/FounderSupport';
import StudioProgression from './components/StudioProgression';
import ExecutionInfrastructure from './components/ExecutionInfrastructure';
import RealWorkShowcase from './components/RealWorkShowcase';
import Participation from './components/Participation';

export const metadata = pageMetadata({
  title: 'We build companies',
  description: 'Bring your venture. Ighodalo Labs builds alongside founders with the people, expertise and infrastructure to build, ship and scale African companies.',
  path: '/'
});
export default function Home() {
  return <main id="main">
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-architecture" aria-hidden="true"><div className="plane plane-a" /><div className="plane plane-b" /><div className="plane plane-c" /><div className="plane plane-d" /><div className="gold-seam" /></div>
      <div className="shell hero-inner"><div className="hero-copy">
        <p className="eyebrow on-dark"><span /> Open for applications</p>
        <h1 id="home-title"><span>We build</span><span>companies.</span></h1>
        <p className="hero-lead">You bring the venture. We build alongside you, assembling the people, expertise and infrastructure to move it forward.</p>
        <p className="hero-line">A founder-led, AI-native Venture Studio building African companies.</p>
        <div className="actions"><Link className="button button-light" href="/apply/start?path=founder">Apply as a founder</Link><Link className="text-link on-dark-link" href="/how-it-works">See how it works <span aria-hidden="true">↗</span></Link></div>
        <Link className="hero-participation" href="#participate">Builders and partners <span aria-hidden="true">↓</span></Link>
      </div></div>
    </section>
    <FounderSupport />
    <StudioProgression />
    <ExecutionInfrastructure />
    <RealWorkShowcase />
    <Participation />
    <section className="studio-invitation" aria-labelledby="invitation-title"><div className="shell studio-invitation-inner">
      <div><p className="studio-kicker">The next company</p><h2 id="invitation-title">Have something<br />worth building?</h2></div>
      <div><p>Tell us what you’re building, where you are today, and what would help you move forward.</p><div className="actions"><Link className="button" href="/apply/start?path=founder">Apply as a founder</Link><Link className="text-link" href="/contact">Talk to us <span aria-hidden="true">↗</span></Link></div></div>
    </div></section>
  </main>;
}

