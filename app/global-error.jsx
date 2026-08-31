'use client';

export default function GlobalError({ reset }) {
  return <html lang="en"><body><main id="main" className="page-intro"><div className="shell narrow"><p className="eyebrow on-dark">Something went wrong</p><h1>The page could not be completed.</h1><div className="page-lead"><p>Try once more, or return to the homepage.</p><div className="error-actions"><button className="button button-light" onClick={() => reset()}>Try again</button><a className="text-link on-dark-link" href="/">Return home</a></div></div></div></main></body></html>;
}
