import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-top shell">
        <div className="footer-brand"><Image src="/logo-warmwhite.png" alt="Ighodalo Labs" width={328} height={104} /></div>
        <p>Ighodalo Labs is an AI-native, builders-first Venture Studio that builds and strengthens companies.</p>
      </div>
      <div className="footer-directory shell">
        <nav aria-label="Company links"><span>Explore</span><Link href="/how-it-works">How it works</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav>
        <nav aria-label="Application links"><span>Apply</span><Link href="/apply/start?path=founder">Founder</Link><Link href="/apply/start?path=builder">Builder</Link><Link href="/apply/start?path=community">Community</Link></nav>
        <nav aria-label="Legal links"><span>Legal</span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      </div>
      <div className="footer-base shell"><p>© {new Date().getFullYear()} Ighodalo Labs Ltd. RC 9713283.</p></div>
      <div className="footer-base shell"><p>© {new Date().getFullYear()} Ighodalo Labs Ltd.</p></div>
    </footer>
  );
}
