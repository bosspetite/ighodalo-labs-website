import PageIntro from '../../components/PageIntro';
import ApplicationForm from './ApplicationForm';
import { pageMetadata } from '../../../lib/site.mjs';

export const metadata = pageMetadata({ title: 'Start an application', description: 'Submit a secure application to build with Ighodalo Labs.', path: '/apply/start', noIndex: true });

export default async function Start({ searchParams }) {
  const query = await searchParams;
  const initialPath = ['founder', 'builder', 'community'].includes(query?.path) ? query.path : 'founder';
  return <main id="main"><PageIntro eyebrow="Application" title="Tell us what you bring."><p>Share the information we need to understand your fit. You can start with an idea, an operating company, a hands-on capability, or a specialist team.</p></PageIntro><ApplicationForm initialPath={initialPath} turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''} isDevelopment={process.env.NODE_ENV !== 'production'} /></main>;
}
