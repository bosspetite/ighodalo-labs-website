import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy and data protection notice for the Ighodalo Labs website, submissions and enquiries.',
  path: '/privacy'
});

export default function Privacy() {
  return (
    <main id="main">
      <PageIntro eyebrow="Legal" title="Privacy policy." />
      <section className="content-page">
        <div className="shell prose">
          <p><strong>Effective date:</strong> 24 September 2026 · <strong>Last updated:</strong> 12 October 2026 · Version 2026-10</p>

          <h2>Data controller</h2>
          <p>
            Ighodalo Labs Ltd<br />
            RC 9713283<br />
            10 Ferrari Close, Alpha Grace Estate, Ibadan-Dugbe, Ibadan, Oyo State 200285, Nigeria<br />
            Contact: <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a>
          </p>

          <h2>Information we collect</h2>
          <p>
            When you register or apply as a founder, join the Builders Network, or enquire about partnering with us, we collect the pathway you choose, your name, email address, optional location and links, your answers, your consent record, and an optional attachment (PDF, DOC, DOCX, PNG, JPG or WEBP, up to 10 MB). When you send an enquiry through the contact form, we collect your name, email address, optional organisation, the topic you choose, your message and your consent record. Technical security records may also be created to protect the forms from abuse.
          </p>

          <h2>Why we collect it and lawful basis</h2>
          <p>
            We process this information to assess fit, communicate with you, coordinate studio exploration, and maintain records of submissions. The lawful basis for processing your submission information is your explicit consent, which you provide when submitting your details.
          </p>

          <h2>Cookies and tracking</h2>
          <p>
            This website uses essential technical cookies and security tokens only (for spam and abuse prevention). We do not use tracking or advertising cookies.
          </p>

          <h2>Pre-launch intake notice</h2>
          <p>
            Founder submissions made before January 2027 register interest. They are kept under the same retention rules as every other submission, set out below.
          </p>

          <h2>Retention and deletion</h2>
          <p>
            We keep submissions and attachments only for as long as we need them for the purpose they were given, and for any period Nigerian law requires. We review what we hold periodically and delete what is no longer needed. You may ask us to delete your submission or attachment at any time by writing to <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a> and quoting your reference.
          </p>

          <h2>Your rights under the Nigeria Data Protection Act 2023</h2>
          <p>
            Under the Nigeria Data Protection Act (NDPA) 2023, you have rights regarding your personal data, including:
          </p>
          <ul>
            <li>The right to access the personal data we hold about you.</li>
            <li>The right to request rectification of inaccurate or incomplete data.</li>
            <li>The right to request erasure of your personal data.</li>
            <li>The right to object to or restrict processing of your data.</li>
            <li>The right to withdraw your consent at any time without affecting the lawfulness of earlier processing.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a>.
          </p>

          <h2>International data transfers</h2>
          <p>
            Our service infrastructure partners (including Supabase, Resend, Vercel, Cloudflare and Upstash) may process data in data centres located outside Nigeria. We ensure appropriate technical and contractual safeguards are in place with all service providers to protect your data according to applicable data protection standards.
          </p>

          <h2>Service providers</h2>
          <p>
            We use trusted infrastructure providers for secure database and private file storage, transactional email delivery, abuse prevention and edge hosting. Providers process information only as necessary to provide these services.
          </p>

          <h2>Analytics</h2>
          <p>
            We use privacy-friendly, aggregate analytics (Vercel Analytics) to measure website traffic and form completion rates, helping us understand how visitors use the site. This service is cookieless and does not track personal data, IP addresses or individual identities across the web. No applicant personal data, contact details, form answers or uploaded files are ever sent to analytics.
          </p>

          <h2>Security</h2>
          <p>
            Submissions are protected through encryption in transit, server-side validation, private attachment storage, access controls and abuse protection mechanisms.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy, for example when we add a service or a legal requirement changes. The current version always appears on this page, with the date it was last updated.
          </p>

          <h2>Contact</h2>
          <p>
            To exercise any of your rights, or to ask how we handle your data, write to <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a>. You also have the right to complain to the Nigeria Data Protection Commission.
          </p>
        </div>
      </section>
    </main>
  );
}
