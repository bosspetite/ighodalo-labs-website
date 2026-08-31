function Footer() {
  return (
    <footer style={{ background: 'var(--surface-dark)', color: 'rgba(255,255,255,0.8)', padding: '44px 20px 56px' }}>
      <div className="section-shell" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18, flexWrap: 'wrap' }}>
        <div>
          <img src="../../assets/logo-warmwhite-tight.png" alt="Ighodalo Labs" style={{ height: 28, marginBottom: 10 }} />
          <div style={{ fontFamily: 'var(--font-accent)', fontSize: 13, letterSpacing: '0.04em' }}>Build. Ship. Scale.</div>
        </div>
        <div style={{ fontSize: 13, opacity: 0.8 }}>© 2026 Ighodalo Labs. Open for applications.</div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
