import { pageMetadata } from '../../lib/site.mjs';
import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import { WhyWeBuild, WhatWeAre, BuildersFirst, VenturesProgress } from '../components/StudioAbout';
import { PageCTA } from '../components/StudioHowItWorks';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'Ighodalo Labs is an AI-native, builders-first venture studio. We work with founders, assembling the builders, expertise and infrastructure each company needs.',
  path: '/about'
});

export default function About() {
  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />
      <PageHero
        eyebrow="About"
        title="Execution is the rare thing."
        lead="Ideas are common. Talent is everywhere. Capital is available. We exist to make execution repeatable."
      />
      <WhyWeBuild />
      <WhatWeAre />
      <BuildersFirst />
      <VenturesProgress />
      <PageCTA num="04" label="Build With Us" />
    </main>
  );
}
