const NS_APPLY = 'IghodaloLabsDesignSystem_a48a5d';
function Apply({ onNav }) {
  const { Button } = window[NS_APPLY];

  const paths = [
    ['Founder', 'I have an idea.', 'Bring the conviction and domain knowledge. We shape the venture around the opportunity.'],
    ['Builder', 'I want to build.', 'Join the operating engine and work with a venture pod to ship the first version.'],
    ['Investor', 'I want to back companies.', 'Support founders and ventures with capital and strategic alignment.']
  ];

  return (
    <div className="page-shell">
      <section className="worldview" style={{ paddingTop: 48 }}>
        <div className="section-shell">
          <div className="section-label">Apply</div>
          <h2 className="section-heading">Choose the path that fits.</h2>
        </div>
      </section>

      <section className="paths-section" style={{ paddingTop: 20 }}>
        <div className="section-shell">
          <div className="paths-grid">
            {paths.map(([name, label, copy]) => (
              <button className="path-door" key={name} type="button" onClick={() => onNav('form')}>
                <div>
                  <small>{name}</small>
                  <strong>{label}</strong>
                </div>
                <p>{copy}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 8 }}>
        <div className="section-shell">
          <div className="cta-panel">
            <h2>Build with us.</h2>
            <div className="cta-row">
              <Button variant="primary" size="lg" onClick={() => onNav('form')}>Submit application</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
window.Apply = Apply;
