import Link from 'next/link';
const paths = [
  { path: 'founder', label: 'Founder', title: 'Build with Ighodalo Labs.', text: 'Bring your venture, insight and commitment to lead. Tell us where you are and what you need to build next.', next: 'We review your venture and contact you if there may be a fit.', cta: 'Apply as a founder' },
  { path: 'builder', label: 'Builder', title: 'Join the Builder Pool.', text: 'Bring hands-on capability in product, engineering, design, AI, growth, operations or research.', next: 'We review your capability and availability for relevant venture opportunities. Placement is not guaranteed.', cta: 'Join the Builder Pool' },
  { path: 'community', label: 'Community / Partner', title: 'Partner with Ighodalo Labs.', text: 'Bring expertise, networks, opportunities or infrastructure that can help ventures move forward.', next: 'We review your contribution and contact you where there is a practical way to collaborate.', cta: 'Start a partner application' }
];
export default function Participation() {
  return <section className="participation-section studio-section" id="participate" aria-labelledby="participation-title"><div className="shell">
    <div className="studio-section-heading"><p className="studio-kicker">A place in the work</p><span className="studio-section-index" aria-hidden="true">05 / Participate</span></div>
    <div className="studio-heading-row"><h2 id="participation-title">Bring what you<br />can build with.</h2><p>Stronger companies create opportunities for meaningful work and economic participation. There is more than one way to contribute.</p></div>
    <div className="participation-paths">{paths.map((item, index) => <article key={item.path} className={index === 0 ? 'participation-path is-founder' : 'participation-path'}>
      <div><span className="studio-kicker">0{index + 1} / {item.label}</span><h3>{item.title}</h3></div>
      <div><p>{item.text}</p><p className="participation-next">{item.next}</p></div>
      <Link className={index === 0 ? 'button' : 'text-link'} href={`/apply/start?path=${item.path}`}>{item.cta}<span aria-hidden="true"> ↗</span></Link>
    </article>)}</div>
    <Link className="text-link participation-more" href="/apply">Compare participation pathways <span aria-hidden="true">↗</span></Link>
  </div></section>;
}

