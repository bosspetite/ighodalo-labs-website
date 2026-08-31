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

const extendedImages = [
  images[images.length - 1],
  ...images,
  images[0]
];

export default function BuildSequence() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);
  const indexRef = useRef(currentIndex);
  indexRef.current = currentIndex;

  const trackRef = useRef(null);
  const touchStart = useRef(null);
  const timerRef = useRef(null);
  const INTERVAL_MS = 3000; // slides every 3 seconds

  useEffect(() => {
    images.forEach(([src]) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timerRef.current = window.setInterval(() => {
      setWithTransition(true);
      setCurrentIndex((prev) => prev + 1);
    }, INTERVAL_MS);
  };

  useEffect(() => {
    startTimer();
    return () => clearTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When transition is disabled for seamless loop reset, re-enable it on the next frames
  useEffect(() => {
    if (!withTransition) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithTransition(true);
        });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [withTransition]);

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;

    if (indexRef.current >= extendedImages.length - 1) {
      setWithTransition(false);
      setCurrentIndex(1);
    } else if (indexRef.current <= 0) {
      setWithTransition(false);
      setCurrentIndex(extendedImages.length - 2);
    }
  };

  const move = (direction) => {
    setWithTransition(true);
    setCurrentIndex((prev) => prev + direction);
    startTimer();
  };

  const finishTouch = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };

  const activeRealIndex = (currentIndex - 1 + images.length) % images.length;

  return (
    <div
      className="build-sequence"
      tabIndex={0}
      aria-label="Automatically rotating company-building image sequence"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') event.preventDefault();
        if (event.key === 'ArrowRight') move(1);
        if (event.key === 'ArrowLeft') move(-1);
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={finishTouch}
    >
      <div
        ref={trackRef}
        className="build-sequence-track"
        style={{
          '--sequence-index': currentIndex,
          ...(withTransition ? {} : { transition: 'none' })
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedImages.map(([src, alt], index) => {
          const realIndex = (index - 1 + images.length) % images.length;
          return (
            <figure className={realIndex === activeRealIndex ? 'is-active' : ''} key={`${src}-${index}`}>
              <Image src={src} alt={alt} fill priority sizes="(max-width: 768px) 100vw, 72vw" />
            </figure>
          );
        })}
      </div>
      <div className="build-sequence-controls">
        <span>0{activeRealIndex + 1} / 0{images.length}</span>
        <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
      </div>
    </div>
  );
}
