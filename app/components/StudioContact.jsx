import Link from 'next/link';
import { IconLead, IconShape, IconPartner } from './StudioIcons';

const CARDS = [
  [IconLead, 'Building a company?', 'Bring insight, conviction and accountability. We assemble the capability around it.', 'Register as a founder', '/apply/start?path=founder'],
  [IconShape, 'Contributing as a builder?', 'Join our Builders Network and we will reach out when a venture needs what you bring.', 'Join the Builders Network', '/apply/start?path=builder'],
  [IconPartner, 'Want to partner with us?', 'Institutions can back the Studio through an annual sponsorship.', 'Partner with us', '/contact?topic=partner']
];

export function ContactRoutes() {
  return (
    <section
      className="ig ig-sec ig-on-warm pat pat-warm pat-sides bridge-from bridge-from-warm-sunk"
      aria-label="Other ways in"
    >
      <div className="ig-shell ig-grid">
        <div className="ig-rail" data-anim="rise">
          <span className="ig-num">02</span>
          <span className="ig-label">Other Ways In</span>
          <span className="ig-rule" aria-hidden="true" />
        </div>
        <div>
          <h2 className="ig-h2" data-anim="split">Or go straight to the right door.</h2>

          <div className="ig-paths ig-paths-3" data-stagger>
            {CARDS.map(([Icon, title, body, cta, href]) => (
              <div className="ig-path" key={title}>
                <span className="pic"><Icon /></span>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link href={href} className="ig-ghost">
                  <span>{cta}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
