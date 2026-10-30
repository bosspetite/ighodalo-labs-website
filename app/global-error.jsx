'use client';

/*
  global-error replaces the root layout when the app itself has failed, so the
  Next router context it would need for <Link> is not guaranteed to be there.
  Next's own documentation uses a plain anchor in this file for that reason, so
  the rule is switched off here deliberately rather than worked around.
  Code Review #24.
*/
/* eslint-disable @next/next/no-html-link-for-pages */
export default function GlobalError({ reset }) {
  return <html lang="en"><body><main id="main" className="page-intro"><div className="shell narrow"><p className="eyebrow on-dark">Something went wrong</p><h1>The page could not be completed.</h1><div className="page-lead"><p>Try once more, or return to the homepage.</p><div className="error-actions"><button className="button button-light" onClick={() => reset()}>Try again</button><a className="text-link on-dark-link" href="/">Return home</a></div></div></div></main></body></html>;
}
