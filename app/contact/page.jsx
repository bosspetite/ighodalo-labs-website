import Link from 'next/link';
import PageIntro from '../components/PageIntro';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'Contact', description: 'Contact Ighodalo Labs for general, partnership, or institutional enquiries not covered by an application.', path: '/contact' });

export default function Contact() {
  const email = process.env.CONTACT_EMAIL || 'support@ighodalolabs.com';
  return <main id="main"><PageIntro eyebrow="Contact" title="Get in touch."><p>For anything that is not an application. If you want to build, apply instead. It is the fastest route to us.</p></PageIntro><section className="content-page"><div className="shell contact-layout"><div><p className="eyebrow">General enquiries</p><h2>Start a conversation.</h2><a className="text-link" href={`mailto:${email}`}>{email} ↗</a></div><div className="contact-apply"><p className="eyebrow">Want to build with us?</p><h2>Choose the application path that fits.</h2><Link className="text-link" href="/apply">Apply →</Link></div></div></section></main>;
  return (
    <main id="main">
      <PageIntro eyebrow="Contact" title="Get in touch.">
        <p>For anything that is not an application. If you want to build, apply instead. It is the fastest route to us.</p>
      </PageIntro>
      <section className="content-page">
        <div className="shell contact-layout">
          <div>
            <p className="eyebrow">General enquiries</p>
            <h2>Start a conversation.</h2>
            <a className="text-link" href={`mailto:${email}`}>{email} ↗</a>
          </div>
          <div className="contact-apply">
            <p className="eyebrow">Want to build with us?</p>
            <h2>Choose the application path that fits.</h2>
            <Link className="button button-primary" href="/apply">Apply →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
