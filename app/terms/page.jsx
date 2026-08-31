import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'Terms', description: 'Terms for use of the Ighodalo Labs website and application intake.', path: '/terms' });

export default function Terms() {
  return <main id="main"><PageIntro eyebrow="Legal" title="Terms of use."/><section className="content-page"><div className="shell prose">
    <h2>Using this site</h2><p>You may use this site to learn about Ighodalo Labs, contact us, and submit an application when intake is active. Do not misuse the site or attempt to disrupt it.</p>
    <h2>Applications</h2><p>We may accept or decline any application at our discretion. Submitting an application creates no obligation on either side until a separate written agreement is signed.</p>
    <h2>Intellectual property</h2><p>The Ighodalo Labs name, logo, and site content are owned by Ighodalo Labs Ltd and may not be copied or reused without permission.</p>
    <h2>Governing law</h2><p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
  </div></section></main>;
}
