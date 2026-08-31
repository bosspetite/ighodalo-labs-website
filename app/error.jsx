'use client';
import Link from 'next/link';
export default function Error({reset}){return <main id="main" className="page-intro"><div className="shell narrow"><p className="eyebrow on-dark">Something went wrong</p><h1>We could not complete that page.</h1><div className="page-lead"><p>Please try again or return home.</p><div className="error-actions"><button className="button button-light" onClick={()=>reset()}>Try again</button><Link className="text-link on-dark-link" href="/">Home</Link></div></div></div></main>}
