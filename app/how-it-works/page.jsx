import { pageMetadata } from '../../lib/site.mjs';
import PageHero from '../components/PageHero';
import Motion from '../components/Motion';
import { TheJourney, Progression, Review, WhatWeBring, PageCTA } from '../components/StudioHowItWorks';

export const metadata = pageMetadata({
  title: 'How it works',
  description:
    'Prospect, Explore, Build, Scale. How Ighodalo Labs assembles builders, expertise and shared infrastructure around ventures at different starting points.',
  path: '/how-it-works'
});

export default function HowItWorks() {
  return (
    <main id="main">
      <Motion />
      <span className="ig-spine" aria-hidden="true" data-spine />
      <PageHero
        eyebrow="How it works"
        title="We build from where the company actually is."
        lead="We assemble the people and capabilities a venture needs around the work."
      />
      <TheJourney />
      <Progression />
      <Review />
      <WhatWeBring />
      <PageCTA num="04" label="Build With Us" />
    </main>
  );
}
