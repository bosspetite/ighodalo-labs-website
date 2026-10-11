import Link from 'next/link';
import { pageMetadata } from '../../lib/site.mjs';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';
import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import { IconLead, IconShape, IconPartner } from '../components/StudioIcons';

export const metadata = pageMetadata({
  title: 'Apply',
  description: 'Register as a founder, join the Builders Network, or partner with Ighodalo Labs.',
  path: '/apply'
});

export default function Apply() {
  const modeCopy = INTAKE_MODE_COPY[getIntakeMode()];

  const paths = [
    {
      Icon: IconLead,
      eyebrow: '01 / For founders',
      title: 'Bring your venture.',
      body: 'For founders and operating business owners building or scaling an African company. We assemble the capability around the company. You lead it, and you pay nothing.',
      note: 'A Venture Pod shaped around your venture where there is a fit.',
      status: modeCopy?.founderStatusLabel || 'Opens January 2027',
      action: modeCopy?.founderCTA || 'Register as a founder',
      href: '/apply/start?path=founder'
    },
    {
      Icon: IconShape,
      eyebrow: '02 / For builders',
      title: 'Join the Builders Network.',
      body: 'Bring hands-on capability in product, engineering, design, AI, data, growth, operations, finance, legal, research or sales. When a venture needs what you bring, we may invite you into its Venture Pod. Experienced builders may be invited to serve as Venture Architects.',
      note: 'Builders who make a meaningful contribution can earn equity in the ventures they help build. Not an employment application.',
      status: 'Rolling intake',
      action: 'Join the Builders Network',
      href: '/apply/start?path=builder'
    },
    {
      Icon: IconPartner,
      eyebrow: '03 / For institutions',
      title: 'Partner with Ighodalo Labs.',
      body: 'Banks, companies, foundations and ecosystem organisations can partner with us through an annual sponsorship of the Studio. It strengthens our capacity to build companies.',
      note: 'It is not an equity investment and does not buy venture outcomes.',
      status: 'Annual sponsorship',
      action: 'Partner with us',
      href: '/contact?topic=partner'
    }
  ];

  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />

      <PageHero
        eyebrow="Apply"
        title="Choose how you want to build with us."
        lead="We review the venture, capability or strategic connection you bring. You do not need to fit a single starting point."
      />

      <section
        className="ig ig-sec ig-on-warm pat pat-warm pat-sides bridge-from bridge-from-forest-deep"
        aria-label="Ways to take part"
      >
        <div className="ig-shell ig-grid">
          <div className="ig-rail" data-anim="rise">
            <span className="ig-num">01</span>
            <span className="ig-label">Three Ways In</span>
            <span className="ig-rule" aria-hidden="true" />
          </div>

          <div>
            <h2 className="ig-h2" data-anim="split">Three ways in. One studio.</h2>

            <div className="ig-paths ig-paths-3" data-stagger>
              {paths.map(({ Icon, eyebrow, title, body, note, status, action, href }) => (
                <div className="ig-path" key={eyebrow}>
                  <span className="pic"><Icon /></span>
                  <span className="pstat">{eyebrow}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className="pnote">{note}</span>
                  <span className="pstatus">{status}</span>
                  <Link href={href} className="ig-ghost">
                    <span>{action}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              ))}
            </div>

            <p className="sv-close" data-anim="rise">
              Not sure which one fits?{' '}
              <Link href="/contact" className="sv-inline-link">Tell us what you are building</Link>{' '}
              and we will point you to the right one.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
