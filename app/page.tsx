'use client'

import { FormEvent, useState } from 'react'

const logoWarm = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-warmwhite-tight-yovhTLUwshplf52zpF8JQn1oVRrbWx.png'
const logoForest = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-forest-tight-f9940AyygFRwMQEO5TsMc8tCRJumYE.png'

const podSteps = [
  ['Founder', 'The idea, domain knowledge, and conviction.'],
  ['Venture Pod', 'Builders assembled to give the venture its first shape.'],
  ['Investor', 'Appropriate capital for the work ahead.'],
  ['Ighodalo Labs', 'The structure that facilitates, governs, and builds.'],
]

type Audience = 'Founder' | 'Builder' | 'Investor'

const audienceCopy: Record<Audience, { prompt: string; label: string; placeholder: string }> = {
  Founder: { prompt: 'Tell us about the idea, domain, and conviction behind it.', label: 'What are you building?', placeholder: 'A short description of your idea and why now.' },
  Builder: { prompt: 'Tell us about the kind of work you want to do and the problems you care about.', label: 'What do you want to build?', placeholder: 'The problems, products, or domains you want to work on.' },
  Investor: { prompt: 'Tell us about your investment interests and how you think about backing companies.', label: 'What are you interested in backing?', placeholder: 'Your focus, context, and how you like to engage.' },
}

function AudienceForm({ audience, onBack }: { audience: Audience; onBack: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 650)
  }

  if (submitted) {
    return <div className="entry-form success-panel" role="status"><p className="section-index">Thank you <span>/</span> Received</p><h3>We have your<br /><i>signal.</i></h3><p>Your response has been captured for this prototype. We&apos;ll keep the next step intentional.</p><button type="button" onClick={onBack}>Return to the ecosystem <span>↗</span></button></div>
  }

  return <form className="entry-form" onSubmit={handleSubmit}>
    <div className="form-heading"><div><span className="form-audience">{audience}</span><h3>{audienceCopy[audience].prompt}</h3></div><button type="button" className="back-button" onClick={onBack}>← Back</button></div>
    <label>Full name<input name="name" required placeholder="Your name" /></label>
    <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
    <label>{audienceCopy[audience].label}<textarea name="context" required rows={4} placeholder={audienceCopy[audience].placeholder} /></label>
    <label>Anything else we should know?<textarea name="notes" rows={3} placeholder="Optional context" /></label>
    <button className="form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending signal…' : 'Submit application'} <span>↗</span></button>
  </form>
}

function FormationArtifact() {
  return (
    <div className="formation-artifact" aria-label="The Ighodalo Formation: independent forces converging into a company">
      <svg viewBox="0 0 700 620" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="forest-plane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#28534e" /><stop offset="1" stopColor="#0d2523" /></linearGradient>
          <linearGradient id="graphite-plane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#687078" /><stop offset="1" stopColor="#25282d" /></linearGradient>
          <filter id="soft-shadow"><feGaussianBlur stdDeviation="13" /></filter>
        </defs>
        <ellipse cx="360" cy="335" rx="205" ry="70" fill="#0b1716" opacity=".72" filter="url(#soft-shadow)" />
        <g className="artifact-wires"><path d="M96 202L279 126L550 176L601 404L397 520L148 430Z" /><path d="M96 202L397 520M279 126L148 430M550 176L397 520M601 404L279 126" /><path d="M96 202L550 176M148 430L601 404" /></g>
        <g className="artifact-planes" style={{ transformOrigin: '334px 300px' }}>
          <path fill="url(#forest-plane)" d="M96 202L279 126L334 300L148 430Z" />
          <path fill="url(#graphite-plane)" d="M279 126L550 176L455 328L334 300Z" />
          <path fill="#183A37" d="M148 430L334 300L455 328L397 520Z" />
          <path fill="#3B3F46" d="M455 328L550 176L601 404L397 520Z" />
          <path fill="#254946" d="M334 300L455 328L397 520L279 390Z" />
          <path fill="#111d1c" d="M279 126L334 300L279 390L205 250Z" />
        </g>
        <g className="artifact-gold"><circle cx="334" cy="300" r="9" /><circle cx="279" cy="126" r="5" /><circle cx="550" cy="176" r="5" /><path d="M334 300L550 176M334 300L397 520" /></g>
        <g className="artifact-marks"><circle cx="334" cy="300" r="62" /><circle cx="334" cy="300" r="106" /><circle cx="334" cy="300" r="153" /></g>
      </svg>
      <span className="artifact-caption">The Ighodalo Formation</span>
    </div>
  )
}

export default function Page() {
  const [activePod, setActivePod] = useState(0)
  const [audience, setAudience] = useState<Audience | null>(null)

  function openAudience(nextAudience: Audience) {
    setAudience(nextAudience)
    window.requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation"><a href="#top" className="brand"><img src={logoForest} alt="Ighodalo Labs" /></a><div className="nav-links"><a href="#pod">Venture Pod</a><a href="#ventures">Ventures</a><a href="#contact">Contact</a></div><a className="nav-cta" href="#contact">Build with us <span>↗</span></a></nav>

      <section id="top" className="hero"><div className="hero-inner shell"><p className="hero-kicker">Ighodalo Labs <span>/</span> Venture building company</p><div className="hero-copy"><h1>We build<br /><i>companies.</i></h1><p className="hero-lede">Ighodalo Labs brings founders, builders and capital together through a structured system for creating new companies.</p><div className="hero-actions"><a className="hero-cta" href="#contact">Build with us <span>→</span></a><a className="hero-secondary" href="#pod">See how it works <span>↓</span></a></div></div><FormationArtifact /></div><div className="hero-rule" /></section>

      <section className="worldview shell section-light"><p className="section-index">01 <span>/</span> Worldview</p><div><p className="world-line">Great ideas are everywhere.</p><p className="world-line">Talent is everywhere.</p><p className="world-line">Capital is available.</p><h2>Execution<br /><i>is rare.</i></h2></div></section>

      <section id="pod" className="pod section-dark"><div className="shell"><p className="section-index">02 <span>/</span> The Venture Pod</p><div className="pod-intro"><h2>Four independent<br /><i>pillars.</i></h2><p>A shared objective: creating a viable company.</p></div><div className="pod-visual"><div className="pod-axis axis-one" /><div className="pod-axis axis-two" /><div className="pod-core" aria-label="Venture Pod core">THE<br /><span>VENTURE</span><small>FORMATION</small></div>{podSteps.map(([title], index) => <button key={title} className={`pod-orbit orbit-${index + 1} ${activePod === index ? 'is-active' : ''}`} onClick={() => setActivePod(index)}>{title}</button>)}</div><div className="pod-detail"><span>0{activePod + 1}</span><div><h3>{podSteps[activePod][0]}</h3><p>{podSteps[activePod][1]}</p></div></div></div></section>

      <section className="process shell section-light"><p className="section-index">03 <span>/</span> From idea to company</p><div className="process-head"><h2>Ideas become<br /><i>real</i> through<br />structured work.</h2><p>The participant journey is simple: <strong>Apply → Match → Build → Govern.</strong> The work changes as the venture takes shape.</p></div><div className="process-line"><span>Apply</span><b>→</b><span>Match</span><b>→</b><span>Build</span><b>→</b><span>Govern</span></div></section>

      <section id="ventures" className="ventures section-dark"><div className="shell"><p className="section-index">04 <span>/</span> Ventures</p><div className="ventures-head"><h2>What we&apos;re<br /><i>building.</i></h2><p>Ventures will be introduced here as they are ready to be shared. No invented companies. No borrowed proof.</p></div><div className="venture-statement"><span>Portfolio</span><strong>In formation.</strong><small>Details will be published as ventures emerge.</small></div></div></section>

      <section className="infrastructure shell section-light"><p className="section-index">05 <span>/</span> Company-building infrastructure</p><div className="infra-head"><h2>Everything a company needs<br /><i>before it can stand alone.</i></h2><p>Product. Engineering. Design. Growth. Operations. Capital. Governance.</p></div></section>

      <section className="people section-light"><div className="shell people-inner"><p className="section-index">06 <span>/</span> People</p><div><h2>Built by people<br /><i>who build.</i></h2><p>Real people and relevant experience will live here. This is a trust surface, not a placeholder for invented credentials.</p><span className="quiet-note">Team profiles coming soon.</span></div></div></section>

      <section id="contact" className="entry section-light shell"><p className="section-index">07 <span>/</span> Enter the ecosystem</p>{audience ? <AudienceForm audience={audience} onBack={() => setAudience(null)} /> : <><h2>Where do you<br /><i>fit?</i></h2><div className="entry-paths"><button type="button" onClick={() => openAudience('Founder')}><span>I have an idea.</span><b>Founder ↗</b></button><button type="button" onClick={() => openAudience('Builder')}><span>I want to build.</span><b>Builder ↗</b></button><button type="button" onClick={() => openAudience('Investor')}><span>I want to back companies.</span><b>Investor ↗</b></button></div></>}</section>

      <section className="final-cta"><div className="shell"><p className="section-index">Ighodalo Labs</p><h2>Let&apos;s build<br /><i>companies.</i></h2><a href="mailto:hello@ighodalo.com">hello@ighodalo.com <span>↗</span></a></div></section><footer className="footer shell"><img src={logoForest} alt="Ighodalo Labs" /><span>© 2026 Ighodalo Labs</span><span>Lagos / Everywhere</span></footer>
    </main>
  )
}
