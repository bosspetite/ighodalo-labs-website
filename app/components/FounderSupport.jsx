import Image from 'next/image';
import Link from 'next/link';

export default function FounderSupport() {
  return <section className="founder-story studio-section" aria-labelledby="founder-story-title"><div className="shell">
    <div className="studio-section-heading"><p className="studio-kicker">Your venture. Our shared endeavour.</p><span className="studio-section-index" aria-hidden="true">01 / Together</span></div>
    <div className="founder-story-spread">
      <figure className="founder-story-photo"><Image src="/images/studio-builders-workspace.jpg" alt="A team collaborating around a table in a bright workspace" fill sizes="(max-width: 760px) 100vw, 65vw" /></figure>
      <div className="founder-story-aside">
        <h2 id="founder-story-title" className="founder-story-statement">You lead.<br />We build<br />alongside you.</h2>
        <p>You bring the venture. We bring the people, expertise and systems to move it forward.</p>
        <Link className="text-link" href="/how-it-works">Find your starting point <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </div></section>;
}

