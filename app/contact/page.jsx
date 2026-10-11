import { Suspense } from 'react';
import { pageMetadata } from '../../lib/site.mjs';
import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import ContactForm from './ContactForm';
import { ContactRoutes } from '../components/StudioContact';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Whatever you are thinking about, we would love to hear from you. Reach out directly to Ighodalo Labs.',
  path: '/contact'
});

export default function Contact() {
  const contactEmail = process.env.CONTACT_EMAIL || 'hello@ighodalolabs.com';

  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />
      <PageHero
        eyebrow="Contact"
        title="Whatever you're thinking about, we'd love to hear from you."
        lead="Building a company, exploring an early idea, looking to partner with us, or bringing an opportunity. Reach out."
      />

      <section
        className="ig ig-sec ig-on-warm-sunk bridge-from bridge-from-forest-deep"
        aria-label="Send us a message"
      >
        <div className="ig-shell ig-grid">
          <div className="ig-rail" data-anim="rise">
            <span className="ig-num">01</span>
            <span className="ig-label">Send A Message</span>
            <span className="ig-rule" aria-hidden="true" />
          </div>
          <div className="sv-formwrap" data-anim="rise">
            <Suspense fallback={<p className="ig-body">Loading form&hellip;</p>}>
              <ContactForm turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''} />
            </Suspense>
            <p className="sv-form-direct">
              Or write to us directly at{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
          </div>
        </div>
      </section>

      <ContactRoutes />
    </main>
  );
}
