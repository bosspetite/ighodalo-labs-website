import Link from 'next/link';
import Image from 'next/image';
import { getIntakeMode, INTAKE_MODE_COPY } from '../../lib/intake-mode.mjs';
import { IconReach, IconDecision, IconBuild, IconLeverage } from './StudioIcons';

const STATIONS = [
  ['Prospect', IconReach],
  ['Explore', IconDecision],
  ['Build', IconBuild],
  ['Scale', IconLeverage]
];

export default function Hero() {
  const modeCopy = INTAKE_MODE_COPY[getIntakeMode()];

  return (
    <section className="hr ig" aria-label="Ighodalo Labs" data-hero>
      <div className="ig-shell hr-grid">
        <div className="hr-copy">
          <p className="ig-micro hr-eyebrow" data-hero-eyebrow>
            Ideas. Builders. Capital. Execution.
          </p>
          <span className="hr-rule" aria-hidden="true" data-hero-rule />

          <h1 className="hr-title" data-anim="split" data-hero-line>
            We build companies.
          </h1>

          <p className="hr-sub" data-hero-sub>
            AI-native, builders-first company-building infrastructure for{' '}
            <span className="ig-gold">Africa.</span>
          </p>

          <div className="hr-actions" data-hero-cta>
            <Link href="/apply/start?path=founder" className="ig-btn">
              <span>{modeCopy.founderCTA}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/how-it-works" className="ig-ghost">
              <span>See how it works</span>
              <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>

          <p className="hr-note" data-hero-sub>{modeCopy.heroEyebrow}</p>
        </div>

        <figure className="hr-media" data-hero-media>
          <Image
            src="/images/hero-studio.jpg"
            alt="A founder reviewing work on a tablet in the studio, with the team behind her."
            fill
            priority
            sizes="(max-width: 1080px) 100vw, 46vw"
            quality={84}
          />
        </figure>
      </div>

      <ul className="ig-shell hr-strip" aria-label="How a company moves through the Studio">
        {STATIONS.map(([label, Icon]) => (
          <li key={label}>
            <Icon />
            <b>{label}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
