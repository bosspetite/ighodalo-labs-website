import PageIntro from '../../components/PageIntro';
import ApplicationForm from './ApplicationForm';
import { pageMetadata } from '../../../lib/site.mjs';

const PATH_CONFIGS = {
  founder: {
    title: 'Founder Application',
    introEyebrow: 'Founder Application',
    introTitle: "We'd love to know what you're building.",
    introLead: "Feel free to give us as much information as you can. The more context you share, the better we can understand you and the project, venture, or company you're building."
  },
  builder: {
    title: 'Builder Application',
    introEyebrow: 'Builder Application',
    introTitle: 'Build with Ighodalo Labs.',
    introLead: 'We work with experienced engineers, designers, product architects, and commercial operators who want to build practical ventures from the inside.'
  },
  community: {
    title: 'Community & Partnership Application',
    introEyebrow: 'Community & Partnership',
    introTitle: 'Partner with Ighodalo Labs.',
    introLead: 'We collaborate with talent ecosystems, domain specialists, and distribution partners across Africa to support company building.'
  }
};

export async function generateMetadata({ searchParams }) {
  const query = await searchParams;
  const path = ['founder', 'builder', 'community'].includes(query?.path) ? query.path : 'founder';
  const config = PATH_CONFIGS[path] || PATH_CONFIGS.founder;

  return pageMetadata({
    title: config.title,
    description: config.introLead,
    path: `/apply/start?path=${path}`,
    noIndex: true
  });
}

export default async function Start({ searchParams }) {
  const query = await searchParams;
  const initialPath = ['founder', 'builder', 'community'].includes(query?.path) ? query.path : 'founder';
  const config = PATH_CONFIGS[initialPath] || PATH_CONFIGS.founder;

  return (
    <main id="main">
      <PageIntro eyebrow={config.introEyebrow} title={config.introTitle}>
        <p>{config.introLead}</p>
      </PageIntro>
      <ApplicationForm
        key={initialPath}
        initialPath={initialPath}
        turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''}
        isDevelopment={process.env.NODE_ENV !== 'production'}
      />
    </main>
  );
}
