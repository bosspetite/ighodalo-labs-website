import Link from 'next/link';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';

/*
  The closing band every new page ends on, so each page resolves on forest the
  way Home, How it works and About already do. Gold label sits at #102C2B for
  5.1:1, and the ground redefines --gold-text for the eyebrow.
*/
export default function ClosingCTA({
  eyebrow = 'Build with us',
  title = 'Have something worth building?',
  body = 'Tell us where you are and what you are working on. We read every message ourselves.',
  primaryHref,
  primaryLabel,
  secondaryHref = '/contact',
  secondaryLabel = 'Talk to us'
}) {
  const modeCopy = INTAKE_MODE_COPY[getIntakeMode()];
  const href = primaryHref || '/apply/start?path=founder';
  const label = primaryLabel || modeCopy?.founderCTA || 'Register as a founder';
  const isPrimaryExternal = typeof href === 'string' && (href.startsWith('http://') || href.startsWith('https://'));
  const isSecondaryExternal = typeof secondaryHref === 'string' && (secondaryHref.startsWith('http://') || secondaryHref.startsWith('https://'));

  return (
    <section className="closing-cta" aria-label={title}>
      <style>{`
        .closing-cta {
          background-color: #183A37;
          --gold-text: #C9A54E;
          color: #F5F4F1;
          padding: clamp(76px, 9vw, 120px) 0;
          border-top: 1px solid rgba(245, 244, 241, 0.12);
        }

        .closing-cta-shell {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
        }

        .closing-cta-inner {
          max-width: 820px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .closing-cta-eyebrow {
          margin: 0;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text);
        }

        .closing-cta-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(32px, 4.4vw, 56px);
          line-height: 1.1;
          letter-spacing: -0.035em;
          font-weight: 700;
          color: #F5F4F1;
          text-wrap: balance;
        }

        .closing-cta-body {
          margin: 0;
          max-width: 620px;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.2vw, 19px);
          line-height: 1.64;
          color: rgba(245, 244, 241, 0.88);
        }

        .closing-cta-actions {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .closing-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 48px;
          padding: 15px 30px;
          background: #B8933F;
          color: #102C2B;
          border: 1px solid #B8933F;
          border-radius: 2px;
          font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: background-color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      color 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 300ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .closing-cta-btn:hover {
          background: #F5F4F1;
          color: #183A37;
          border-color: #F5F4F1;
        }

        .closing-cta-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          min-height: 48px;
          font: 600 13px/1 'Space Grotesk', monospace, sans-serif;
          letter-spacing: 0.06em;
          color: #F5F4F1;
          text-decoration: none;
          border-bottom: 1px solid rgba(245, 244, 241, 0.4);
          transition: color 250ms ease, border-color 250ms ease;
        }

        .closing-cta-link:hover {
          color: var(--gold-text);
          border-color: var(--gold-text);
        }

        @media (max-width: 600px) {
          .closing-cta-actions {
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
          }

          .closing-cta-btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="closing-cta-shell">
        <div className="closing-cta-inner">
          <p className="closing-cta-eyebrow">{eyebrow}</p>
          <h2 className="closing-cta-title">{title}</h2>
          <p className="closing-cta-body">{body}</p>
          <div className="closing-cta-actions">
            <Link
              className="closing-cta-btn"
              href={href}
              {...(isPrimaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span>{label}</span>
              <span aria-hidden="true">{isPrimaryExternal ? '↗' : '→'}</span>
            </Link>
            <Link
              className="closing-cta-link"
              href={secondaryHref}
              {...(isSecondaryExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span>{secondaryLabel}</span>
              <span aria-hidden="true">{isSecondaryExternal ? '↗' : '→'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
