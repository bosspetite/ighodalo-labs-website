const NS = 'IghodaloLabsDesignSystem_a48a5d';
function Header({ page, onNav }) {
  const { Button } = window[NS];

  const link = (label, target, key) => (
    <a
      key={key}
      href="#"
      onClick={(e) => {
        e.preventDefault();
        onNav(target);
      }}
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: '0.02em',
        color: page === target ? 'var(--color-primary)' : 'var(--color-ink)',
        opacity: page === target ? 1 : 0.8,
      }}
    >
      {label}
    </a>
  );

  return (
    <div className="nav-shell">
      <header className="site-header">
        <div className="brand-block" onClick={() => onNav('home')} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNav('home'); } }}>
          <img className="brand-mark" src="../../assets/monogram-forest-tight.png" alt="Ighodalo Labs monogram" />
          <img className="brand-wordmark" src="../../assets/logo-forest-tight.png" alt="Ighodalo Labs" />
        </div>

        <nav className="site-nav" aria-label="Primary navigation">
          {link('Ventures', 'home', 'ventures')}
          {link('How We Build', 'how', 'how-link')}
          {link('About', 'home', 'about')}
          <Button variant="primary" size="sm" className="nav-cta" onClick={() => onNav('apply')}>
            Build with us
          </Button>
        </nav>
      </header>
    </div>
  );
}
window.Header = Header;
