const capabilities = [
  { title: 'Shape & build', items: 'Research · Product · Design · Engineering · AI & Data' },
  { title: 'Operate & grow', items: 'Operations · Growth & Distribution · Finance' },
  { title: 'Strengthen the company', items: 'Talent · Domain expertise · Legal & Governance' }
];
export default function ExecutionInfrastructure() {
  return <section className="execution-section studio-section" aria-labelledby="execution-title"><div className="shell">
    <div className="studio-section-heading"><p className="studio-kicker">Execution infrastructure</p><span className="studio-section-index" aria-hidden="true">03 / Around you</span></div>
    <div className="studio-heading-row"><h2 id="execution-title">The right capabilities.<br />Working together.</h2><p>Different ventures need different support. We assemble the combination that fits.</p></div>
    <div className="execution-system">
      <div className="execution-centre"><span className="studio-kicker">At the centre</span><h3>You.<br />Your venture.</h3><p>Insight, conviction<br />and leadership.</p><span className="execution-connection" aria-hidden="true" /></div>
      <div className="execution-people">
        <div><span className="execution-dot" aria-hidden="true" /><h3>Builders & Venture Pods</h3><p>A multidisciplinary team around your venture.</p></div>
        <div><span className="execution-dot" aria-hidden="true" /><h3>Venture Architects</h3><p>Experienced guidance where it's needed.</p></div>
      </div>
      <div className="execution-capabilities">{capabilities.map(group => <div key={group.title}><h3>{group.title}</h3><p className="execution-disciplines">{group.items}</p></div>)}</div>
    </div>
    <div className="execution-foundation"><span className="studio-kicker">A shared foundation</span><p>Technology, AI and operating systems, shared across every venture.</p></div>
  </div></section>;
}

