const NS_HOW = 'IghodaloLabsDesignSystem_a48a5d';
function HowItWorks({ onNav }) {
  const { Button } = window[NS_HOW];

  const steps = [
    ['01', 'Apply', 'Founders, builders, and investors begin through one shared entry point.'],
    ['02', 'Match', 'We align the idea, capability, and operating model around the venture.'],
    ['03', 'Build', 'The pod ships the first meaningful product and enters the market with intention.'],
    ['04', 'Govern', 'Ighodalo Labs structures accountability as the company grows.']
  ];

  return (
    <div className="page-shell">
      <section className="worldview" style={{ paddingTop: 48 }}>
        <div className="section-shell">
          <div className="section-label">How we build</div>
          <h2 className="section-heading">The venture is formed in stages.</h2>
          <div className="worldview-stack" style={{ marginTop: 26 }}>
            <div className="worldview-line">Great ideas are everywhere.</div>
            <div className="worldview-line">Talent is everywhere.</div>
            <div className="worldview-line">Capital is available.</div>
            <div className="worldview-line">Execution is rare.</div>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <div className="section-shell">
          <div className="journey-list">
            {steps.map(([n, title, copy]) => (
              <article className="journey-item" key={n}>
                <span className="journey-number">{n}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 8 }}>
        <div className="section-shell">
          <div className="cta-panel">
            <h2>Build with us.</h2>
            <div className="cta-row">
              <Button variant="primary" size="lg" onClick={() => onNav('apply')}>Start an application</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
window.HowItWorks = HowItWorks;
