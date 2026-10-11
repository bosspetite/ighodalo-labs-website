import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy and data protection notice for the Ighodalo Labs website, submissions and enquiries.',
  path: '/privacy'
});

export default function Privacy() {
  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />

      <PageHero
        eyebrow="Legal"
        title="Privacy policy."
        lead="How Ighodalo Labs handles the information you share through this site, its forms and its enquiries."
      />

      <section
        className="ig ig-sec ig-on-warm pat pat-warm pat-foot bridge-from bridge-from-forest-deep"
        aria-label="Privacy policy"
      >
        <div className="ig-shell ig-grid">
          <div className="ig-rail" data-anim="rise">
            <span className="ig-num">01</span>
            <span className="ig-label">Privacy policy</span>
            <span className="ig-rule" aria-hidden="true" />
          </div>

          <div className="sv-legal" data-anim="rise">
          <p><strong>Effective Date:</strong> 24 September 2026 · Version 2026-09</p>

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
            Founder submissions made before January 2027 register interest. How long they are kept is set by legal review, like all retention policies.
          </p>

          <h2>Retention and deletion</h2>
          <p>
            Submissions and attachments are kept for a period determined by our operational requirements and external legal review. You may request deletion of your submission or attachment at any time by contacting us at <a href="mailto:hello@ighodalolabs.com">hello@ighodalolabs.com</a> quoting your reference. Detailed retention schedules are pending external counsel review (CrestHall Attorneys).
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
            The website does not currently use analytics. If privacy-friendly aggregate analytics are introduced, no applicant personal data or answers will be transmitted.
          </p>

          <h2>Security</h2>
          <p>
            Submissions are protected through encryption in transit, server-side validation, private attachment storage, access controls and abuse protection mechanisms.
          </p>
          </div>
        </div>
      </section>
    </main>
  );
}
