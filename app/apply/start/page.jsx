import { redirect } from 'next/navigation';
import PageIntro from '../../components/PageIntro';
import ApplicationForm from './ApplicationForm';
import { pageMetadata, getRuntimeEnv } from '../../../lib/site.mjs';
import { getIntakeMode } from '../../../lib/intake-mode.mjs';

function getPathConfig(path, intakeMode) {
  if (path === 'builder') {
    return {
      title: 'Join the Builders Network',
      introEyebrow: 'Builders Network',
      introTitle: 'Join the Builders Network.',
      introLead: 'Builders are engineers, designers, product, data, commercial and operating specialists who contribute hands-on to ventures. Joining adds you to our Builders Network for review. It is not an application for employment with Ighodalo Labs.'
    };
  }

  // Default to founder
  const isPrelaunch = intakeMode !== 'open';
  return {
    title: isPrelaunch ? 'Register interest' : 'Founder Application',
    introEyebrow: isPrelaunch ? 'Founder Registration' : 'Founder Application',
    introTitle: "We'd love to know what you're building.",
    introLead: isPrelaunch
      ? "We will be in touch when venture intake opens in January 2027. Feel free to give us as much information as you can. The more context you share, the better we can understand you and the project, venture, or company you're building."
      : "Feel free to give us as much information as you can. The more context you share, the better we can understand you and the project, venture, or company you're building."
  };
}

export async function generateMetadata({ searchParams }) {
  const query = await searchParams;
  if (query?.path === 'community') {
    redirect('/contact?topic=partner');
  }
  const path = query?.path === 'builder' ? 'builder' : 'founder';
  const intakeMode = getIntakeMode();
  const config = getPathConfig(path, intakeMode);

  return pageMetadata({
    title: config.title,
    description: config.introLead,
    path: `/apply/start?path=${path}`,
    noIndex: true
  });
}

export default async function Start({ searchParams }) {
  const query = await searchParams;
  if (query?.path === 'community') {
    redirect('/contact?topic=partner');
  }
  const initialPath = query?.path === 'builder' ? 'builder' : 'founder';
  const initialSprintAvailable = query?.sprints === '1' || query?.sprints === 'true';
  const intakeMode = getIntakeMode();
  const config = getPathConfig(initialPath, intakeMode);
  const turnstileSiteKey = getRuntimeEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY') || getRuntimeEnv('TURNSTILE_SITE_KEY');

  return (
    <main id="main">
      <PageIntro eyebrow={config.introEyebrow} title={config.introTitle}>
        <p>{config.introLead}</p>
      </PageIntro>
      <ApplicationForm
        key={`${initialPath}-${initialSprintAvailable ? 'sprints' : 'standard'}`}
        initialPath={initialPath}
        initialSprintAvailable={initialSprintAvailable}
        turnstileSiteKey={turnstileSiteKey}
      />
    </main>
  );
}
