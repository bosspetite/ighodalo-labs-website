const NS_HOME = 'IghodaloLabsDesignSystem_a48a5d';
function Home({ onNav }) {
  const { Button } = window[NS_HOME];

  const worldview = [
    'Great ideas are everywhere.',
    'Talent is everywhere.',
    'Capital is available.',
    'Execution is rare.'
  ];

  const formation = [
    { label: 'Founder', title: 'Idea', body: 'The conviction and domain knowledge that set a company in motion.' },
    { label: 'Venture Pod', title: 'Execution', body: 'A focused team assembled to turn the idea into a business.' },
    { label: 'Investor', title: 'Capital', body: 'The support that allows the venture to scale with discipline.' },
    { label: 'Ighodalo Labs', title: 'Structure', body: 'The operating model that governs momentum and accountability.' }
  ];

  const capabilities = [
    ['01', 'Product', 'Early product positioning, prototyping, and the first decisive product bets.'],
    ['02', 'Engineering', 'Product and platform execution from concept to the first ship-ready build.'],
    ['03', 'Design', 'Brand, interaction, and product experience that make the company legible and credible.'],
    ['04', 'Growth', 'Market entry, traction, and the systems that turn attention into demand.'],
    ['05', 'Operations', 'Governance and operational structure that keep ventures coherent as they scale.'],
    ['06', 'Capital', 'Funding alignment and strategic support where the venture needs it most.']
  ];

  const audiencePaths = [
    { name: 'Founder', text: 'I have an idea.', blurb: 'You bring the conviction. We bring the structure.' },
    { name: 'Builder', text: 'I want to build.', blurb: 'Join the venture-building engine and ship with focus.' },
    { name: 'Investor', text: 'I want to back companies.', blurb: 'Back the ventures, people, and operating model behind them.' }
  ];

  return (
    <div className="page-shell">
      <section className="hero-surface">
        <div className="section-shell hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Venture building</div>
            <h1 className="hero-title">We build<br />companies.</h1>
            <p className="hero-sub">Ideas. Builders. Capital. Execution.</p>
            <div className="hero-actions">
              <button className="primary-action" onClick={() => onNav('apply')}>Build with us</button>
              <button className="secondary-action" onClick={() => onNav('how')}>How we build</button>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-geometry">
              <div className="geo-block one" />
              <div className="geo-block two" />
              <div className="geo-block three" />
              <div className="geo-block four" />
              <div className="hero-sigil" />
            </div>
          </div>
        </div>
      </section>

      <section className="worldview">
        <div className="section-shell">
          <div className="section-label">Worldview</div>
          <div className="worldview-stack">
            {worldview.map((line) => (
              <div className="worldview-line" key={line}>{line}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="section-shell story-grid">
          <div className="story-photo" aria-label="Builders in a focused company-building environment" />
          <div className="story-copy">
            <div className="section-label">Human formation</div>
            <h2 className="section-heading">Ideas alone do not become companies.</h2>
            <p>Enduring ventures are built by people who stay close to the work, keep moving with intent, and build together with real accountability.</p>
            <p>That is the discipline at the centre of Ighodalo Labs.</p>
          </div>
        </div>
      </section>

      <section className="formation-section">
        <div className="section-shell">
          <div className="section-label">Venture formation</div>
          <h2 className="section-heading">The venture emerges from a shared system.</h2>

          <div className="formation-panel">
            <div className="formation-rail">
              {formation.map((item, index) => (
                <div key={item.label} className={`formation-step ${index === 0 ? 'active' : ''}`}>
                  <strong>{item.label}</strong>
                  <span>{item.title}</span>
                </div>
              ))}
            </div>

            <div className="formation-visual" aria-label="Formation of a venture from founder, pod, investor and Ighodalo Labs into one venture system">
              <div className="formation-grid">
                {formation.map((item) => (
                  <div className="formation-tile" key={item.label}>
                    <small>{item.label}</small>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <div className="section-shell">
          <div className="section-label">How we build</div>
          <h2 className="section-heading">One continuous journey.</h2>

          <div className="journey-list">
            <article className="journey-item">
              <span className="journey-number">01</span>
              <h3>Apply</h3>
              <p>Founders, builders, and investors come through a single entry point.</p>
            </article>
            <article className="journey-item">
              <span className="journey-number">02</span>
              <h3>Match</h3>
              <p>We align the right people, intent, and operating structure around the opportunity.</p>
            </article>
            <article className="journey-item">
              <span className="journey-number">03</span>
              <h3>Build</h3>
              <p>The venture ships, learns, and compounds through disciplined execution.</p>
            </article>
            <article className="journey-item">
              <span className="journey-number">04</span>
              <h3>Govern</h3>
              <p>Structure and accountability keep the company coherent as it scales.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="capability-section">
        <div className="section-shell">
          <div className="section-label">Built-in capability</div>
          <h2 className="section-heading">The operating model is the advantage.</h2>

          <div className="capability-list">
            {capabilities.map(([index, title, body]) => (
              <article className="capability-item" key={title}>
                <span className="index">{index}</span>
                <strong>{title}</strong>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="paths-section">
        <div className="section-shell">
          <div className="section-label">Choose a path</div>
          <h2 className="section-heading">Enter the ecosystem.</h2>

          <div className="paths-grid">
            {audiencePaths.map((path) => (
              <button
                key={path.name}
                className="path-door"
                onClick={() => onNav('apply')}
                type="button"
              >
                <div>
                  <small>{path.name}</small>
                  <strong>{path.text}</strong>
                </div>
                <p>{path.blurb}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="section-shell">
          <div className="cta-panel">
            <h2>Build with us.</h2>
            <div className="cta-row">
              <button className="primary-action" onClick={() => onNav('apply')}>Start an application</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
window.Home = Home;
