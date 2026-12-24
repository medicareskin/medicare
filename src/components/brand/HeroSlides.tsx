'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Slide = { src: string; label: string; href: string };

/**
 * Hero slideshow inside the arch: photographs cross-fade every 5 seconds, each with a
 * link to its treatment area. It pauses while hovered or focused and does not auto-play
 * for visitors who ask for reduced motion; the dots choose a slide directly.
 */
export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[index];
  return (
    <div
      className="ms-slides"
      role="group"
      aria-roledescription="carousel"
      aria-label="Treatment areas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ms-arch">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            className="ms-slides__img"
            data-active={i === index}
            src={s.src}
            alt=""
            fill
            priority={i === 0}
            sizes="(min-width: 960px) 520px, 100vw"
          />
        ))}
      </div>
      <div className="ms-slides__bar">
        <Link className="ms-slides__label" href={current.href}>{current.label}</Link>
        <div className="ms-slides__dots">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className="ms-slides__dot"
              aria-label={`Show ${s.label}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
