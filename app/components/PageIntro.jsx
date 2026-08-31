export default function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro">
      <div className="shell narrow">
        <p className="eyebrow on-dark">{eyebrow}</p>
        <h1>{title}</h1>
        {children && <div className="page-lead">{children}</div>}
      </div>
    </section>
  );
}
