'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const images = [
  ['/images/nigeria-carousel-01.jpg', 'A Nigerian professional working on a laptop in a Lagos office'],
  ['/images/nigeria-carousel-02.jpg', 'Nigerian business professionals discussing strategy in Lagos'],
  ['/images/nigeria-carousel-03.jpg', 'Two Nigerian businesswomen working with laptops in Lagos'],
  ['/images/nigeria-carousel-04.jpg', 'A Nigerian team holding a focused planning meeting'],
  ['/images/nigeria-carousel-05.jpg', 'Three Nigerian professionals collaborating around a laptop']
];

export default function BuildSequence() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const timerRef = useRef(null);
  const REST_MS = 5000; // resting/display time
  const TRANSITION_MS = 800; // animation duration
  const TOTAL_MS = REST_MS + TRANSITION_MS; // interval between transition starts

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timerRef.current = window.setInterval(() => setActive((current) => (current + 1) % images.length), TOTAL_MS);
  };

  useEffect(() => {
    startTimer();
    return () => clearTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const move = (direction) => {
    setActive((current) => (current + direction + images.length) % images.length);
    // restart timer so the next image rests for the full REST_MS
    startTimer();
  };
  const finishTouch = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <div className="build-sequence" tabIndex={0} aria-label="Automatically rotating company-building image sequence" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onKeyDown={(event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') event.preventDefault();
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    }} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={finishTouch}>
      <div className="build-sequence-track" style={{ '--sequence-index': active }}>
        {images.map(([src, alt], index) => <figure className={index === active ? 'is-active' : ''} key={src}><Image src={src} alt={alt} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 72vw" /></figure>)}
      </div>
    </div>
  );
}
