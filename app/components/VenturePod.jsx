'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

const states = ['Venture', 'Needs', 'Assembly', 'Pod'];
const needs = ['Product', 'Operations', 'Growth', 'Capital'];
const contributors = [
  ['Founder', 'Direction and conviction'],
  ['Builders', 'Hands-on capability'],
  ['Capital', 'Resources and runway'],
  ['Labs', 'Structure and coordination']
];
const capabilities = ['Product', 'Engineering', 'Design', 'AI / Data', 'Operations', 'Growth', 'Finance', 'Sales', 'Research', 'Governance'];
const photographs = [
  ['/images/project-table.jpg', 'A founder reviewing business evidence with collaborators around a project table'],
  ['/images/lagos-product.jpg', 'Nigerian colleagues discussing product and operational work'],
  ['/images/lagos-builders.jpg', 'A multidisciplinary team actively coordinating work in Lagos'],
  ['/images/design-studio.jpg', 'A coordinated product and company-building working session']
];

function Picture({ index, className = '' }) {
  const [src, alt] = photographs[index];
  return <figure className={className}><Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 68vw" /></figure>;
}

export default function VenturePod() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(null);
  const move = (direction) => setActive((current) => Math.min(3, Math.max(0, current + direction)));
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <div className="pod-story" tabIndex={0} onKeyDown={(event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') event.preventDefault();
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    }} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={onTouchEnd} aria-label="How a Venture Pod forms">
      <div className="pod-story-stage">
        <div className={`pod-scene scene-${active}`}>
          {active === 0 && <><Picture index={0} className="pod-venture-image" /><div className="pod-question"><span>The venture</span><h3>What does this company need now?</h3><p>Every Pod starts with that question.</p></div></>}
          {active === 1 && <><Picture index={1} className="pod-needs-image" /><div className="pod-stage-lower pod-needs-lower"><span>Needs</span><h3>What capabilities would move this company forward?</h3><p>The answer is different for every venture.</p><div className="pod-needs-list" aria-label="Illustrative venture needs">{needs.map((need) => <small key={need}>{need}</small>)}</div></div></>}
          {active === 2 && <div className="pod-assembly"><Picture index={2} className="pod-assembly-image" /><div className="pod-stage-lower"><span>Assembly</span><h3>Who needs to come together?</h3><p>We assemble the right mix around the work.</p></div></div>}
          {active === 3 && <div className="pod-complete"><Picture index={3} className="pod-complete-image" /><div className="pod-complete-title"><span>Venture Pod</span><h3>A multidisciplinary team assembled around what the company needs.</h3><div className="pod-capability-list" aria-label="Illustrative Venture Pod capabilities">{capabilities.map((capability) => <small key={capability}>{capability}</small>)}</div></div></div>}
        </div>
        <aside className="pod-story-info">
          <span className="pod-state-number">0{active + 1} / 04</span>
          <p className="pod-state-name">{states[active]}</p>
          {active === 0 && <p>The company comes first. Its current reality determines what happens next.</p>}
          {active === 1 && <p>We identify the few capabilities that matter now, not a fixed menu of services.</p>}
          {active === 2 && <p>People, expertise, resources and accountability begin to assemble around the work.</p>}
          {active === 3 && <div className="pod-role-list">{contributors.map(([title, role], index) => <div key={title}><span>0{index + 1}</span><strong>{title}</strong><small>{role}</small></div>)}</div>}
          <div className="pod-story-controls"><button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Previous Venture Pod stage">←</button><button type="button" onClick={() => move(1)} disabled={active === 3} aria-label="Next Venture Pod stage">→</button></div>
          <nav aria-label="Venture Pod story stages">{states.map((state, index) => <button key={state} type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)}><span>0{index + 1}</span>{state}</button>)}</nav>
        </aside>
      </div>
    </div>
  );
}
