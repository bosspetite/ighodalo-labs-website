import PageIntro from '../components/PageIntro';
import EntryConvergence from '../components/EntryConvergence';
import StudioProgression from '../components/StudioProgression';
import VenturePodImmersive from '../components/VenturePodImmersive';
import CapabilitiesInMotion from '../components/CapabilitiesInMotion';
import RealWorkShowcase from '../components/RealWorkShowcase';
import WhatHappensNext from '../components/WhatHappensNext';
import HowItWorksCTA from '../components/HowItWorksCTA';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'How it works',
  description: 'How Ighodalo Labs diagnoses constraints, assembles Venture Pods, and helps companies build, ship, and scale.',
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
          A venture may reach Ighodalo Labs as an idea, prototype, product, early venture, existing business, or operating company. We diagnose what is holding it back, then assemble the people and capabilities needed around that constraint.
        </p>
      </PageIntro>

      {/* 01 Entry States (FROZEN) */}
      <EntryConvergence />

      {/* 02 Studio Progression: Build. Ship. Scale. (FROZEN) */}
      <StudioProgression />

      {/* 03 Venture Pod: Capability assembly around the work */}
      <VenturePodImmersive />

      {/* 04 Capabilities in Motion: Large image-led editorial stories */}
      <CapabilitiesInMotion />

      {/* 05 Real Work / Evidence: High Alpha style anonymous showcase */}
      <RealWorkShowcase />

      {/* 06 What Happens Next: Post-Ship branching destination architecture */}
      <WhatHappensNext />

      {/* 07 Final CTA: Unboxed editorial close */}
      <HowItWorksCTA />
    </main>
  );
}
