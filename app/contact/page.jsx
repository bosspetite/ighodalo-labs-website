import Link from 'next/link';
import { Suspense } from 'react';
import PageIntro from '../components/PageIntro';
import ContactForm from './ContactForm';
import { pageMetadata } from '../../lib/site.mjs';
import { isPrelaunch } from '../../lib/intake-mode.mjs';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Whatever you are thinking about, we would love to hear from you. Reach out directly to Ighodalo Labs.',
  path: '/contact'
});

export default function Contact() {
  const contactEmail = process.env.CONTACT_EMAIL || 'hello@ighodalolabs.com';
  const isPre = isPrelaunch();

  return (
    <main id="main">
      <PageIntro
        eyebrow="Contact"
        title="Whatever you're thinking about, we'd love to hear from you."
      >
        <p>
          Whether you are building a company, exploring an early idea, looking to partner with us, bringing an opportunity, or simply believe there is something we should know about, reach out.
        </p>
      </PageIntro>

      <section className="contact-editorial-section">
        <style>{`
          .contact-editorial-section {
            background-color: var(--warm, #F5F4F1);
            color: var(--black, #1C1C1C);
            padding: 80px 0 140px;
          }

          .contact-shell {
            max-width: 960px;
            margin: 0 auto;
            padding: 0 24px;
            box-sizing: border-box;
          }

          /* Direct Open Communication Frame */
          .contact-main-frame {
            background: #FFFFFF;
            border-radius: 4px;
            padding: 64px 56px;
            box-shadow: 0 4px 24px rgba(24, 58, 55, 0.04);
            display: flex;
            flex-direction: column;
            gap: 48px;
          }

          @media (max-width: 768px) {
            .contact-editorial-section {
              padding: 48px 0 80px;
            }
            .contact-shell {
              padding: 0 16px;
            }
            .contact-main-frame {
              padding: 32px 20px;
              gap: 32px;
            }
          }

          @media (max-width: 360px) {
            .contact-shell {
              padding: 0 12px;
            }
            .contact-main-frame {
              padding: 24px 14px;
              gap: 28px;
            }
          }

          .contact-primary-block {
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .contact-direct-block {
            padding-top: 40px;
            border-top: 1px solid var(--line, #E2E0DA);
          }

          .contact-kicker {
            font: 600 11px/1 'Space Grotesk', sans-serif;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: var(--gold-text, #7A5F1E);
          }

          .contact-whatsapp {
            margin: 14px 0 0;
            font-size: 15px;
            line-height: 1.6;
            color: #4A5052;
          }

          .contact-whatsapp a {
            color: inherit;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 3px;
            text-decoration-thickness: 1px;
          }

          .contact-whatsapp a:hover,
          .contact-whatsapp a:focus-visible {
            color: #7A5F1E;
          }

          .contact-email-link {
            font: 700 clamp(18px, 5.2vw, 48px)/1.15 'Hanken Grotesk', sans-serif;
            letter-spacing: -0.025em;
            color: var(--forest, #183A37);
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            max-width: 100%;
            white-space: nowrap;
            word-break: normal;
            transition: color 0.2s ease;
          }

          .contact-email-link:hover {
            color: var(--gold-text, #7A5F1E);
          }

          .contact-email-arrow {
            display: inline-block;
            font-size: 0.85em;
            line-height: 1;
            transition: transform 0.2s ease;
          }

          .contact-email-link:hover .contact-email-arrow {
            transform: translate(2px, -2px);
          }

          @media (max-width: 360px) {
            .contact-email-link {
              font-size: 16px;
            }
          }

          .contact-reassurance {
            font-size: clamp(15px, 1.6vw, 17px);
            line-height: 1.65;
            color: var(--graphite, #3B3F46);
            margin: 0;
            max-width: 620px;
          }

          /* Secondary Pathway Rail */
          .contact-secondary-rail {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
            padding-top: 40px;
            border-top: 1px solid var(--line, #E2E0DA);
          }

          @media (max-width: 820px) {
            .contact-secondary-rail {
              grid-template-columns: 1fr;
              gap: 24px;
            }
          }

          .contact-path-item {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .contact-path-title {
            font: 700 18px/1.2 'Hanken Grotesk', sans-serif;
            color: var(--forest, #183A37);
            margin: 0;
          }

          .contact-path-text {
            font-size: 14px;
            line-height: 1.55;
            color: var(--graphite, #3B3F46);
            margin: 0;
          }

          .contact-action-link {
            font: 600 13px/1 'Space Grotesk', sans-serif;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--forest, #183A37);
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 6px;
            transition: color 0.2s ease;
          }

          .contact-action-link:hover {
            color: var(--gold-text, #7A5F1E);
          }
        `}</style>

        <div className="contact-shell">
          <div className="contact-main-frame">
            {/* Enquiry Form with Suspense for useSearchParams */}
            <Suspense fallback={<div>Loading form...</div>}>
              <ContactForm turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''} />
            </Suspense>

            {/* Direct Email Hub */}
            <div className="contact-primary-block contact-direct-block">
              <span className="contact-kicker">Or email us directly</span>
              <a className="contact-email-link" href={`mailto:${contactEmail}`}>
                <span>{contactEmail}</span>
                <span className="contact-email-arrow" aria-hidden="true">↗</span>
              </a>
              <p className="contact-reassurance">
                We thoroughly review every email we receive and respond as soon as we can. There are no gatekeepers or rigid criteria for reaching out.
              </p>
              {/* The number the Company Profile and the partner brochure both carry. */}
              <p className="contact-whatsapp">
                Prefer WhatsApp? Message us on{' '}
                <a href="https://wa.me/2347062023568" target="_blank" rel="noopener noreferrer">
                  +234 706 202 3568
                </a>
                .
              </p>
            </div>

            {/* Secondary Pathways */}
            <div className="contact-secondary-rail">
              <div className="contact-path-item">
                <h2 className="contact-path-title">Building a Company?</h2>
                <p className="contact-path-text">
                  If you have a venture, prototype, or active operating business and want to explore building together, share your context with us.
                </p>
                <Link className="contact-action-link" href="/apply/start?path=founder">
                  {isPre ? 'Register as a founder →' : 'Apply as a founder →'}
                </Link>
              </div>

              <div className="contact-path-item">
                <h2 className="contact-path-title">Contributing as a Builder?</h2>
                <p className="contact-path-text">
                  If you are an engineer, designer, product lead, or commercial operator who wants to contribute to ventures, join our Builders Network.
                </p>
                <Link className="contact-action-link" href="/apply/start?path=builder">
                  Join the Builders Network →
                </Link>
              </div>

              <div className="contact-path-item">
                <h2 className="contact-path-title">Want to partner with us?</h2>
                <p className="contact-path-text">
                  Institutions can back the Studio through an annual sponsorship.
                </p>
                <Link className="contact-action-link" href="/contact?topic=partner">
                  Partner with us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
