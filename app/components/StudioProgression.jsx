import Link from 'next/link';

const stages = [
  { name: 'Build', title: 'Turn the constraint into the work.', description: 'Assemble the people, product and systems the venture needs, wherever it starts.', outcome: 'A stronger foundation.' },
  { name: 'Ship', title: 'Put the company into motion.', description: 'Get it into customers’ hands and build the ability to operate on its own.', outcome: 'Real-world operation.' },
  { name: 'Scale', title: 'Grow what is working.', description: 'Strengthen distribution, leadership and systems for the next stage.', outcome: 'A more independent company.' }
];
export default function StudioProgression() {
  return <section className="studio-progression studio-section" id="build-ship-scale" aria-labelledby="progression-title"><div className="shell">
    <div className="studio-section-heading"><p className="studio-kicker">How we build</p><span className="studio-section-index" aria-hidden="true">02 / Forward</span></div>
    <div className="studio-heading-row"><h2 id="progression-title">Build. Ship. Scale.</h2><p>The starting point can change.<br />The direction is forward.</p></div>
    <ol className="studio-stages">{stages.map((stage, index) => <li key={stage.name}>
      <div className={`stage-structure stage-structure-${index}`} aria-hidden="true"><i /><i /><i /></div>
      <div className="stage-name"><span className="studio-section-index">0{index + 1}</span><h3>{stage.name}</h3></div>
      <h4>{stage.title}</h4><p>{stage.description}</p><span className="stage-outcome">{stage.outcome}</span>
    </li>)}</ol>
    <div className="studio-progression-foot"><p>You lead throughout. We help build the company’s capacity to stand on its own.</p><Link className="text-link" href="/apply/start?path=founder">Build with us <span aria-hidden="true">↗</span></Link></div>
  </div></section>;
}

