'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from './Icon';

export type HeroSlide = { src: string; label: string; more: string; href: string; title: ReactNode; text: string;
  /** Focal point: keeps the face in view when the wide photograph is cropped on a phone. */
  at: string;
  /** Moves a centred subject to the right on wide screens, clear of the text. */
  shift?: string;
};

/**
 * Full-screen hero slider: headline, text and photograph change together every 6 seconds.
 * The page heading and `children` (the booking actions) stay put. Auto-play stops on hover,
 * focus, the pause button, any manual choice, and for visitors who ask for reduced motion.
 */
export function HeroSlides({ slides, heading, children }: { slides: HeroSlide[]; heading: ReactNode; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [playing, held, slides.length]);

  const show = (i: number) => {
    setPlaying(false);
    setIndex((i + slides.length) % slides.length);
  };

  return (
    <div
      className="ms-stage"
      role="group"
      aria-roledescription="carousel"
      aria-label="Treatment areas"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const moved = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 50) show(index + (moved < 0 ? 1 : -1));
      }}
    >
      <div className="ms-stage__view">
        <div className="ms-stage__photos">
          {slides.map((s, i) => (
            <Image
              key={s.src}
              className="ms-slides__img"
              data-active={i === index}
              src={s.src}
              style={{ objectPosition: s.at, '--shift': s.shift } as CSSProperties}
              alt=""
              fill
              preload={i === 0}
              sizes="(min-width: 960px) 100vw, 800px"
            />
          ))}
        </div>
        <div className="ms-stage__text">
          {heading}
          <div className="ms-slides__copy" aria-live={playing ? 'off' : 'polite'}>
            {slides.map((s, i) => (
              <div className="ms-slides__panel" data-active={i === index} key={s.src}>
                <p className="ms-hero__title">{s.title}</p>
                <p className="ms-lead ms-hero__lead">{s.text}</p>
                <Link className="ms-hero__more" href={s.href}>{s.more}<Icon name="chevron" /></Link>
              </div>
            ))}
          </div>
          {children}
        </div>
      </div>

      <div className="ms-slides__bar">
        <div className="ms-slides__tabs">
          {slides.map((s, i) => (
            <button key={s.src} type="button" className="ms-slides__tab" aria-current={i === index ? 'true' : undefined} onClick={() => show(i)}>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
        <div className="ms-slides__controls">
          <button type="button" className="ms-slides__btn ms-slides__btn--prev" aria-label="Previous slide" onClick={() => show(index - 1)}><Icon name="chevron" /></button>
          <button type="button" className="ms-slides__btn" aria-label={playing ? 'Pause slides' : 'Play slides'} onClick={() => setPlaying(!playing)}>
            <svg className="ms-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></svg>
          </button>
          <button type="button" className="ms-slides__btn" aria-label="Next slide" onClick={() => show(index + 1)}><Icon name="chevron" /></button>
        </div>
      </div>
    </div>
  );
}
