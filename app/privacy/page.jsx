import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'Privacy', description: 'Privacy information for the Ighodalo Labs website, applications and enquiries.', path: '/privacy' });

export default function Privacy() {
  return <main id="main"><PageIntro eyebrow="Legal" title="Privacy policy."/><section className="content-page"><div className="shell prose">
    <h2>Information we collect</h2><p>When you apply as a Founder, Builder, or Community or Partner applicant, we collect the route you choose, your name, email address, optional location and links, your answers, your consent record, and an optional attachment (PDF, Word, PNG, JPG or WEBP, up to 10 MB). When you send an enquiry through the contact form, we collect your name, email address, optional organisation, the topic you choose, your message and your consent record. Technical security records may also be created to protect the forms from abuse.</p>
    <h2>Why we collect it</h2><p>We use this information to understand what you bring, assess fit, reply to you, protect the intake process, and keep a reliable record of what was submitted and how it was followed up.</p>
    <h2>Consent</h2><p>Both the application forms and the contact form require your explicit consent for Ighodalo Labs to contact you about your submission. A submission without that consent is not accepted or stored. The version of this privacy notice in force at the time is stored with your consent record.</p>
    <h2>Emails we send</h2><p>After a successful submission we send you one acknowledgement email with your reference and an explanation of what happens next, and we send an internal notification to the Ighodalo Labs team. We do not create an account for you and we do not add you to a marketing list.</p>
    <h2>How submissions are reviewed</h2><p>Each submission is kept as a private internal record with a reference number. Authorised members of the Ighodalo Labs team use it to track who is reviewing it, its review status, the next step, and internal notes about the follow up. These review details are internal and are not published.</p>
    <h2>Attachments and storage</h2><p>Submissions and attachments are stored privately with our database and storage provider. Attachments are not published and are not available through public links. Access is limited to authorised Ighodalo Labs team members.</p>
    <h2>Service providers</h2><p>We use providers for secure database and private file storage, transactional email, abuse prevention and rate limiting, and hosting. They process information only where needed to operate the website and intake process. The confirmed provider list will be published before launch.</p>
    <h2>Analytics</h2><p>The website does not currently use analytics. If aggregate analytics are introduced, application answers, names, email addresses, locations, messages and attachment details will not be sent to them.</p>
    <h2>Security</h2><p>Submissions are handled through server-side validation, access controls, private storage, abuse prevention, and restricted service credentials. No internet service can be guaranteed completely secure.</p>
    <h2>Retention and deletion</h2><p>A final retention period and public privacy contact have not yet been approved. The confirmed request route will be published before launch. Until then, you can write to hello@ighodalolabs.com, quoting your reference, about your submission.</p>
    <h2>Applicant privacy</h2><p>Do not include unnecessary sensitive information in your answers, messages or attachment. We use the information you submit only for the purposes described here.</p>
    <h2>Data controller</h2><p>Ighodalo Labs Ltd, RC 9713283, Nigeria.</p>
  </div></section></main>;
}
