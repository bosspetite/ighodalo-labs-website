const builders = ['Product and design', 'Engineering and AI', 'Operations and finance', 'Legal and governance', 'Sales and growth', 'Research and sector expertise'];

export default function BuildersFirst({ compact = false }) {
  return (
    <section className={`builder-first section${compact ? ' is-compact' : ''}`}>
      <div className="shell">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Builders-first</p>
            <h2>Builders stay close to the work.</h2>
          </div>
          <p>{compact ? "The people creating value stay close to the company they're helping build." : 'A Builder is anyone who materially contributes hands-on to creating, strengthening, operating, advancing, or commercialising a venture. The term is wider than software development.'}</p>
        </div>
        {!compact && <div className="builder-band">
          {builders.map((item, i) => (
            <span key={item}>
              <b>0{i + 1}</b>
              <span>{item}</span>
            </span>
          ))}
        </div>}
      </div>
    </section>
  );
}
