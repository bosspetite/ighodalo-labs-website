import { pageMetadata } from '../lib/site.mjs';
import HeroChapter from './components/HeroChapter';
import WhatWeDoChapter from './components/WhatWeDoChapter';
import HowWeBuildChapter from './components/HowWeBuildChapter';
import LifecycleChapter from './components/LifecycleChapter';
import PeopleAndAIChapter from './components/PeopleAndAIChapter';
import LeverageAndEquityChapter from './components/LeverageAndEquityChapter';
import EconomicDignityChapter from './components/EconomicDignityChapter';
import ParticipationChapter from './components/ParticipationChapter';

export const metadata = pageMetadata({
  title: 'Ighodalo Labs | AI-native venture studio',
  description: 'Bring your venture. Ighodalo Labs works with founders, assembling the builders, expertise and infrastructure each company needs.',
  path: '/'
});

export default function Home() {
  return (
    <main id="main" className="homepage-flowing-experience">
      <style>{`
        .homepage-flowing-experience {
          background-color: #183A37;
          color: #F5F4F1;
          overflow-x: hidden;
          width: 100%;
          min-height: 100vh;
        }
      `}</style>

      {/* Chapter 01: Hero (We Build Companies & Evolved Architectural Assembly Visual) */}
      <HeroChapter />

      {/* Chapter 02: What We Do (Warm White Editorial Introduction) */}
      <WhatWeDoChapter />

      {/* Chapter 03: How We Build (Capability Assembly & Multidisciplinary Pods) */}
      <HowWeBuildChapter />

      {/* Chapter 04: Lifecycle (Prospect -> Explore -> Build -> Scale & 90-Day Evidence Decisions) */}
      <LifecycleChapter />

      {/* Chapter 05: People & AI (Human Builders, Builder Equity Pool & AI Operating Layer) */}
      <PeopleAndAIChapter />

      {/* Chapter 06: Leverage & Ownership (Operating Layer Diagram, AI & Builder Equity) */}
      <LeverageAndEquityChapter />

      {/* Chapter 07: Economic Dignity (Slow Tempo, Credo & African Production Economy) */}
      <EconomicDignityChapter />

      {/* Chapter 07: Participation (Three Doorways & Resolution to Footer) */}
      <ParticipationChapter />
    </main>
  );
}
