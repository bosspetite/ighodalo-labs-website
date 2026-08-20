'use client'

import { useState } from 'react'

const logo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-forest-tight-f9940AyygFRwMQEO5TsMc8tCRJumYE.png'

const ventureSteps = [
  ['01', 'Signal', 'We look for the quiet, consequential problem hiding in plain sight.'],
  ['02', 'Frame', 'We turn the signal into a sharp thesis, then test the edges.'],
  ['03', 'Form', 'We build the first working system with the people closest to it.'],
  ['04', 'Release', 'We make it useful in the world, then let the company take shape.'],
]

const capabilities = ['Product strategy', 'Systems & operations', 'Brand & narrative', 'Capital & partnerships']

function FormationField() {
  return (
    <div className="formation-field" aria-label="Signals converging into a company formation">
      <svg viewBox="0 0 640 560" role="img" aria-hidden="true">
        <g className="formation-lines"><path d="M116 130L310 260L520 104M310 260L516 436M310 260L108 445M310 260L382 74" /><path d="M116 130L382 74M520 104L516 436M108 445L516 436" /></g>
        <g className="formation-rings"><circle cx="310" cy="260" r="104" /><circle cx="310" cy="260" r="156" /><circle cx="310" cy="260" r="208" /></g>
        <g className="formation-nodes"><circle cx="116" cy="130" r="13" /><circle cx="520" cy="104" r="13" /><circle cx="108" cy="445" r="13" /><circle cx="516" cy="436" r="13" /><circle cx="382" cy="74" r="13" /></g>
        <path className="formation-form" d="M310 164c26 25 57 55 57 96s-31 71-57 96c-26-25-57-55-57-96s31-71 57-96Z" />
        <circle className="formation-core" cx="310" cy="260" r="18" />
      </svg>
      <span className="formation-label formation-label-a">separate</span><span className="formation-label formation-label-b">connect</span><span className="formation-label formation-label-c">converge</span>
    </div>
  )
}

export default function Page() {
  const [activeStep, setActiveStep] = useState(0)
  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation"><a href="#top" className="brand"><img src={logo} alt="Ighodalo Labs" /></a><div className="nav-links"><a href="#approach">Approach</a><a href="#ventures">Ventures</a><a href="#contact">Contact</a></div><a className="nav-cta" href="#contact">Start a conversation <span>↗</span></a></nav>

      <section id="top" className="hero shell"><div className="hero-copy"><p className="eyebrow">Independent venture studio <span>•</span> Lagos / Everywhere</p><h1>We form what<br /><em>comes next.</em></h1><p className="hero-lede">Ighodalo Labs is a venture studio building enduring companies for a world in motion.</p><a className="text-link" href="#approach">See how we work <span>↓</span></a></div><FormationField /><div className="scroll-note">Scroll to explore <span>↓</span></div></section>

      <section id="approach" className="worldview section shell"><div className="section-index">01 <span>/</span> The view</div><div className="worldview-content"><h2>The best companies<br />begin as <em>questions.</em></h2><p>We believe the next generation of meaningful companies will be built by people willing to look again. We partner with curious founders, practitioners, and institutions to turn important questions into useful realities.</p><a className="text-link" href="#pod">Our point of view <span>↗</span></a></div></section>

      <section id="pod" className="pod section shell"><div className="section-index">02 <span>/</span> The model</div><div className="pod-heading"><h2>One studio.<br /><em>Many directions.</em></h2><p>A venture pod brings the right mix of conviction, craft, and care around each opportunity. No assembly line. No fixed playbook.</p></div><div className="pod-system"><div className="pod-grid-mark" /><div className="pod-center">IGHODALO<br /><span>LABS</span></div><button className="pod-node node-one" onClick={() => setActiveStep(0)} aria-label="View signal">Signal</button><button className="pod-node node-two" onClick={() => setActiveStep(1)} aria-label="View frame">Frame</button><button className="pod-node node-three" onClick={() => setActiveStep(2)} aria-label="View form">Form</button><button className="pod-node node-four" onClick={() => setActiveStep(3)} aria-label="View release">Release</button></div><div className="pod-detail"><span>{ventureSteps[activeStep][0]}</span><div><h3>{ventureSteps[activeStep][1]}</h3><p>{ventureSteps[activeStep][2]}</p></div><div className="step-controls">{ventureSteps.map((step, i) => <button key={step[0]} aria-label={`Show ${step[1]}`} className={i === activeStep ? 'active' : ''} onClick={() => setActiveStep(i)} />)}</div></div></section>

      <section className="journey section shell"><div className="section-index">03 <span>/</span> The practice</div><div className="journey-copy"><h2>From first<br /><em>principle</em> to<br />full <em>flight.</em></h2><p>Ideas are easy to admire. We prefer to give them a body. Our practice moves at the speed of learning—from the first sketch to the first customer and beyond.</p></div><div className="journey-line"><div><strong>Question</strong><span>Something worth asking</span></div><div><strong>Experiment</strong><span>Something worth trying</span></div><div><strong>Company</strong><span>Something worth keeping</span></div></div></section>

      <section id="ventures" className="ventures section shell"><div className="section-index">04 <span>/</span> The portfolio</div><div className="ventures-intro"><h2>Things we’re<br /><em>bringing to life.</em></h2><p>We’re early by design. The portfolio is growing carefully, around problems that deserve a different answer.</p></div><div className="venture-grid"><article><span>In formation</span><h3>Venture One</h3><p>A new system for a world still learning how to move differently.</p><a href="#contact">Register interest ↗</a></article><article><span>Coming into focus</span><h3>Venture Two</h3><p>Placeholder description for the next company in the studio.</p><a href="#contact">Register interest ↗</a></article></div></section>

      <section className="capabilities section shell"><div className="section-index">05 <span>/</span> The infrastructure</div><div className="capabilities-head"><h2>Built for the<br /><em>long run.</em></h2><p>The work is more than a launch. We bring the systems, perspective, and staying power that help good ideas become durable companies.</p></div><div className="capability-list">{capabilities.map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><span>↗</span></div>)}</div></section>

      <section className="people section shell"><div className="section-index">06 <span>/</span> The people</div><div className="people-copy"><h2>Small team.<br /><em>Wide aperture.</em></h2><p>We’re a compact group of builders, operators, and listeners. People who know that the best work often starts before anyone is watching.</p><p className="placeholder">Team profiles coming soon.</p></div></section>
      <section id="contact" className="contact section shell"><p className="eyebrow">07 / The invitation</p><h2>Have a question<br />worth <em>forming?</em></h2><p>Tell us what you’re seeing. We’re always interested in the early, unfinished version of a good idea.</p><a className="contact-link" href="mailto:hello@ighodalo.com">hello@ighodalo.com <span>↗</span></a></section><footer className="footer shell"><img src={logo} alt="Ighodalo Labs" /><span>© 2026 Ighodalo Labs</span><span>Lagos / Everywhere</span></footer>
    </main>
  )
}
