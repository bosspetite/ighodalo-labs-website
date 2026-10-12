import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Terms of Use',
  description: 'Terms for use of the Ighodalo Labs website, participation pathways and application intake.',
  path: '/terms'
});

export default function Terms() {
  return (
    <main id="main">
      <PageIntro eyebrow="Legal" title="Terms of use." />
      <section className="content-page">
        <div className="shell prose">
          <p><strong>Effective date:</strong> 24 September 2026 · <strong>Last updated:</strong> 12 October 2026 · Version 2026-10</p>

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
            To the fullest extent permitted by applicable law, Ighodalo Labs Ltd and its representatives shall not be liable for any indirect, incidental, special, consequential or punitive damages arising out of or relating to your use of this site or your submission of materials. Nothing in these terms excludes any liability that cannot be excluded under Nigerian law.
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of Nigeria.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            We may update these terms from time to time, for example when we add a service or a legal requirement changes. The current version always appears on this page, with the date it was last updated. Continuing to use the site after a change means you accept the updated terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a>. Ighodalo Labs Ltd, RC 9713283, Ibadan, Nigeria.
          </p>
        </div>
      </section>
    </main>
  );
}
