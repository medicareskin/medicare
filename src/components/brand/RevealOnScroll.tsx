'use client';

import { useEffect } from 'react';

/**
 * Scroll reveal for elements with class "ms-reveal". On mount, those still below the
 * screen are marked data-reveal="pending" (hidden by brand-v2.css) and shown as they
 * scroll into view. Without JavaScript nothing is ever hidden.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.removeAttribute('data-reveal');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll<HTMLElement>('.ms-reveal').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.dataset.reveal = 'pending';
      io.observe(el);
    });
    return () => {
      io.disconnect();
      document.querySelectorAll('[data-reveal]').forEach((el) => el.removeAttribute('data-reveal'));
    };
  }, []);
  return <div className="ms-progress" aria-hidden="true" />;
}
