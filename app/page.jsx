import { pageMetadata } from '../lib/site.mjs';
import StudioHero from './components/StudioHero';
import Motion from './components/Motion';
import {
  WhatWeDo,
  HowWeBuild,
  People,
  Dignity,
  Participate
} from './components/StudioSections';

export const metadata = pageMetadata({
  title: 'We build companies',
  description:
    'Bring your venture. Ighodalo Labs works with founders, assembling the builders, expertise and infrastructure each company needs. Venture intake opens January 2027.',
  path: '/'
});

export default function Home() {
  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />
      <StudioHero />
      <WhatWeDo />
      <HowWeBuild />
      <People />
      <Dignity />
      <Participate />
    </main>
  );
}
