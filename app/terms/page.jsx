import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Terms of Use',
  description: 'Terms for use of the Ighodalo Labs website, participation pathways and application intake.',
  path: '/terms'
});

export default function Terms() {
  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />

      <PageHero
        eyebrow="Legal"
        title="Terms of use."
        lead="The terms for using this site, the participation pathways and venture intake."
      />

      <section
        className="ig ig-sec ig-on-warm pat pat-warm pat-foot bridge-from bridge-from-forest-deep"
        aria-label="Terms of use"
      >
        <div className="ig-shell ig-grid">
          <div className="ig-rail" data-anim="rise">
            <span className="ig-num">01</span>
            <span className="ig-label">Terms of use</span>
            <span className="ig-rule" aria-hidden="true" />
          </div>

          <div className="sv-legal" data-anim="rise">
          <p><strong>Effective Date:</strong> 24 September 2026 · Version 2026-09</p>

          <h2>Using this site</h2>
          <p>
            You may use this site to learn about Ighodalo Labs, contact us, register interest, join the Builders Network, and apply as a founder once venture intake opens. Do not misuse the site or attempt to disrupt it.
          </p>

          <h2>Submissions and registrations</h2>
          <p>
            Registering interest does not reserve a place, guarantee admission, or create an obligation for Ighodalo Labs to admit a venture into the Studio or allocate resources. Joining the Builders Network is not an application for employment with Ighodalo Labs and does not guarantee placement on a Venture Pod. Submitting an application creates no obligation on either side until a separate written agreement is signed.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The Ighodalo Labs name, logo, and site content are owned by Ighodalo Labs Ltd and may not be copied or reused without permission.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by applicable law, Ighodalo Labs Ltd and its representatives shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of this site or your submission of materials. Complete liability terms will be updated upon finalization of onboarding with external legal counsel (CrestHall Attorneys).
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of Nigeria.
          </p>
          </div>
        </div>
      </section>
    </main>
  );
}
