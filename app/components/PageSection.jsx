/*
  One section shell for every page built after the October review.

  The reviewer's note was that the pages did not rhyme. Rather than restyle
  each new page by hand and drift again, every section on the new pages comes
  from here and takes one of three grounds. The order milk, warm, forest
  repeats the beat already running on Home, How it works and About, and the
  forest ground redefines --gold-text so gold labels stay above 4.5:1 on it.
*/

const GROUNDS = {
  milk: {
    bg: '#F5F4F1',
    heading: '#183A37',
    body: '#4A5052',
    rule: 'rgba(24, 58, 55, 0.28)',
    hair: 'rgba(24, 58, 55, 0.12)',
    card: '#FFFFFF',
    gold: '#7A5F1E'
  },
  warm: {
    bg: '#EDEBE6',
    heading: '#183A37',
    body: '#4A5052',
    rule: 'rgba(24, 58, 55, 0.28)',
    hair: 'rgba(24, 58, 55, 0.12)',
    card: '#F5F4F1',
    gold: '#7A5F1E'
  },
  forest: {
    bg: '#183A37',
    heading: '#F5F4F1',
    body: 'rgba(245, 244, 241, 0.86)',
    rule: 'rgba(245, 244, 241, 0.32)',
    hair: 'rgba(245, 244, 241, 0.14)',
    card: 'rgba(245, 244, 241, 0.05)',
    gold: '#C9A54E'
  }
};

export default function PageSection({
  ground = 'milk',
  /*
    `tight` cuts the vertical padding for sections that hold little content.
    The standard padding is sized for a dense section; on a short one it reads
    as emptiness rather than air. The two selectors below are mutually
    exclusive, so a tight section cannot inherit the standard padding from
    another instance of the same ground elsewhere on the page.
  */
  tight = false,
  eyebrow,
  title,
  lead,
  id,
  label,
  children
}) {
  const g = GROUNDS[ground] || GROUNDS.milk;

  return (
    <section className={`pg-section pg-${ground}${tight ? ' pg-tight' : ''}`} id={id} aria-label={label || eyebrow || title}>
      <style>{`
        .pg-section.pg-${ground} {
          background-color: ${g.bg};
          color: ${g.body};
          --gold-text: ${g.gold};
          --pg-heading: ${g.heading};
          --pg-body: ${g.body};
          --pg-rule: ${g.rule};
          --pg-hair: ${g.hair};
          --pg-card: ${g.card};
        }

        .pg-section.pg-${ground}:not(.pg-tight) {
          padding: clamp(72px, 8.5vw, 118px) 0;
        }

        .pg-section.pg-${ground}.pg-tight {
          padding: clamp(46px, 5.2vw, 74px) 0;
        }
      `}</style>
      <style>{`
        .pg-section {
          position: relative;
        }

        .pg-shell {
          width: min(1280px, calc(100% - clamp(32px, 6vw, 80px)));
          margin: 0 auto;
        }

        .pg-head {
          max-width: 860px;
          margin-bottom: clamp(40px, 5vw, 64px);
        }

        .pg-eyebrow {
          display: block;
          margin: 0 0 20px;
          font-family: 'Space Grotesk', monospace, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-text);
        }

        .pg-title {
          margin: 0;
          font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(30px, 4.1vw, 50px);
          line-height: 1.14;
          letter-spacing: -0.035em;
          font-weight: 700;
          color: var(--pg-heading);
          text-wrap: balance;
        }

        .pg-lead {
          margin: 20px 0 0;
          max-width: 720px;
          font-family: 'Hanken Grotesk', Arial, -apple-system, sans-serif;
          font-size: clamp(16.5px, 1.2vw, 19px);
          line-height: 1.66;
          color: var(--pg-body);
        }

        .pg-rule {
          height: 1px;
          background: var(--pg-rule);
          margin-top: clamp(28px, 3.4vw, 40px);
        }
      `}</style>

      <div className="pg-shell">
        {(eyebrow || title || lead) && (
          <div className="pg-head">
            {eyebrow && <span className="pg-eyebrow">{eyebrow}</span>}
            {title && <h2 className="pg-title">{title}</h2>}
            {lead && <p className="pg-lead">{lead}</p>}
            <div className="pg-rule" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
