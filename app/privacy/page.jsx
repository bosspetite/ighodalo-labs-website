import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'Privacy', description: 'Privacy information for the Ighodalo Labs website and application intake.', path: '/privacy' });

export default function Privacy() {
  return <main id="main"><PageIntro eyebrow="Legal" title="Privacy policy."/><section className="content-page"><div className="shell prose">
    <h2>Information we collect</h2><p>When you apply, we collect the path you choose, your name, email, optional location, links, application answers, consent record, and an optional PDF or Word attachment. Technical security records may also be created to protect the form from abuse.</p>
    <h2>Why we collect it</h2><p>We use application information to understand what you bring, assess fit, contact you about the application, protect the intake process, and maintain necessary application records.</p>
    <h2>Consent</h2><p>The application requires explicit consent for Ighodalo Labs to contact you about your application. The version of the privacy notice shown at the time is stored with the consent record.</p>
    <h2>Attachments and storage</h2><p>Attachments are stored privately. They are not published and are not provided through permanent public links. Access is intended for authorised review workflows only.</p>
    <h2>Service providers</h2><p>Secure database, private file storage, abuse prevention, notification, hosting, and privacy-conscious analytics providers may process information only where needed to operate the application flow. The final provider list will be confirmed before launch.</p>
    <h2>Analytics</h2><p>Aggregate events may help us understand page views and application progress. Application answers, names, email addresses, locations, messages, and attachment details must not be sent to analytics.</p>
    <h2>Security</h2><p>Applicant data is handled through server-side validation, access controls, private storage, abuse prevention, and restricted service credentials. No internet service can be guaranteed completely secure.</p>
    <h2>Retention and deletion</h2><p>A final retention period and public privacy contact have not yet been approved. The confirmed request route will be published before launch.</p>
    <h2>Applicant privacy</h2><p>Do not include unnecessary sensitive information in your answers or attachment. We use applicant information only for the intake and related institutional purposes described here.</p>
    <h2>Data controller</h2><p>Ighodalo Labs Ltd, RC 9713283, Nigeria.</p>
  </div></section></main>;
}
