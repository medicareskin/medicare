'use client';

import { useEffect, useState } from 'react';

/**
 * Microsoft Clarity (heatmaps + session recordings) for booking/report UX review.
 *
 * Off unless NEXT_PUBLIC_CLARITY_PROJECT_ID is set. Even then it loads ONLY after the
 * visitor taps "Allow" (stored in localStorage), and:
 *  - every form is masked (data-clarity-mask on forms), so names, numbers and
 *    concerns are never uploaded;
 *  - ad storage is always "denied" via Clarity Consent API v2;
 *  - nothing loads on the booking page.
 * This is a health website: confirm the clinic's decision on session recording
 * (kit 00-START-HERE "Decisions") and mention Clarity in the privacy policy first.
 */
const ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? '';
const KEY = 'ms-analytics-consent';

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

function loadClarity(id: string) {
  const w = window as unknown as { clarity?: ClarityFn };
  if (w.clarity) return;
  const fn: ClarityFn = (...args: unknown[]) => { (fn.q = fn.q || []).push(args); };
  w.clarity = fn;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  fn('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
}

function maskForms() {
  document.querySelectorAll('form:not([data-clarity-mask])').forEach((f) => f.setAttribute('data-clarity-mask', 'true'));
}

export function ClarityConsented() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!ID || /^\/book-appointment\b/.test(location.pathname)) return;
    const choice = localStorage.getItem(KEY);
    if (choice === 'granted') { maskForms(); loadClarity(ID); }
    else if (!choice) setAsk(true);
    const mo = new MutationObserver(maskForms);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  if (!ID || !ask) return null;
  const decide = (v: 'granted' | 'denied') => {
    localStorage.setItem(KEY, v);
    setAsk(false);
    if (v === 'granted') { maskForms(); loadClarity(ID); }
  };
  return (
    <div className="ms ms-consent" role="region" aria-label="Analytics choice">
      <p>
        May we record anonymous page use (clicks and scrolling) to improve this website? Forms are always hidden from the
        recording. <a href="/privacy-policy/">Privacy policy</a>
      </p>
      <div className="ms-btn-row">
        <button className="ms-btn ms-btn--primary" type="button" onClick={() => decide('granted')}>Allow</button>
        <button className="ms-btn ms-btn--secondary" type="button" onClick={() => decide('denied')}>No thanks</button>
      </div>
    </div>
  );
}
