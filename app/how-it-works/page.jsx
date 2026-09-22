import PageIntro from '../components/PageIntro';
import EntryConvergence from '../components/EntryConvergence';
import StudioProgression from '../components/StudioProgression';
import RealWorkShowcase from '../components/RealWorkShowcase';
import HowItWorksCTA from '../components/HowItWorksCTA';
import ExecutionInfrastructure from '../components/ExecutionInfrastructure';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'How it works',
  description: 'Build, Ship, Scale. How Ighodalo Labs assembles Builders, expertise and shared infrastructure around founder-led ventures at different starting points.',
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
          You lead the venture. We assemble the people, systems and capabilities it needs around you, starting from where the company actually is.
        </p>
      </PageIntro>

      {/* 01 Entry States */}
      <EntryConvergence />

      {/* Public lifecycle, distinct from entry maturity. */}
      <StudioProgression />

      <ExecutionInfrastructure />

      {/* 04 Real Work / Evidence */}
      <RealWorkShowcase />

      {/* 05 Final CTA */}
      <HowItWorksCTA />
    </main>
  );
}
