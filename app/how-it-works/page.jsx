import PageIntro from '../components/PageIntro';
import EntryConvergence from '../components/EntryConvergence';
import StudioProgression from '../components/StudioProgression';
import RealWorkShowcase from '../components/RealWorkShowcase';
import HowItWorksCTA from '../components/HowItWorksCTA';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'How it works',
  description: 'How Ighodalo Labs helps African companies build, ship, and scale.',
  path: '/how-it-works'
});

export default function HowItWorks() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="How it works"
        title="We build from where the company actually is."
      >
        <p>
          We assemble the people and capabilities a venture needs around the work.
        </p>
      </PageIntro>

      {/* 01 Entry States */}
      <EntryConvergence />

      {/* 02 Studio Progression: Build. Ship. Scale. */}
      <StudioProgression />

      {/* 03 Real Work / Evidence */}
      <RealWorkShowcase />

      {/* 04 Final CTA */}
      <HowItWorksCTA />
    </main>
  );
}
