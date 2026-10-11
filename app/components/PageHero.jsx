import Link from 'next/link';

/*
  The inner-page hero. Same language as the home hero, at two thirds the
  height: gold eyebrow, a rule, the title revealed word by word, one short
  lead. The pattern pools in the lower left, away from the type.
*/
export default function PageHero({ eyebrow, title, lead, cta }) {
  return (
    <section className="ph ig" aria-label={eyebrow} data-hero>
      <div className="ig-shell ph-inner">
        <p className="ig-micro ph-eyebrow" data-hero-eyebrow>{eyebrow}</p>
        <span className="ph-rule" aria-hidden="true" data-hero-rule />
        <h1 className="ph-title" data-anim="split" data-hero-line>{title}</h1>
        {lead && <p className="ph-lead" data-hero-sub>{lead}</p>}
        {cta && (
          <div className="ph-actions" data-hero-cta>
            <Link href={cta.href} className="ig-btn">
              <span>{cta.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
