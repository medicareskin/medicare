'use client';

import { useEffect, useState } from 'react';

/**
 * Measurement that loads ONLY after the visitor taps "Allow" (stored in localStorage):
 *
 *  - Google Analytics 4 and the Google Ads tag (corrections sheet item 19, kit F), on the
 *    live medicareskin.com host only. ConversionEvents then sends call, WhatsApp,
 *    directions and booking events. Ad personalisation stays "denied": this is a health
 *    website, so no remarketing audiences are built.
 *  - Microsoft Clarity (heatmaps + session recordings), only if
 *    NEXT_PUBLIC_CLARITY_PROJECT_ID is set. Every form is masked (data-clarity-mask), its
 *    ad storage is always "denied", and it never loads on the booking page.
 *
 * No names, numbers or health concerns are sent to either. The booking page never shows
 * the question; it only loads the Google tag if the visitor already allowed it elsewhere.
 */
const GA4_ID = 'G-VKXB0V10DX';
const ADS_ID = 'AW-16538695288';
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? '';
const KEY = 'ms-analytics-consent';

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
type GoogleWindow = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

const isLiveHost = () => /(^|\.)medicareskin\.com$/.test(location.hostname);
const isBookingPage = () => /^\/book-appointment\b/.test(location.pathname);

function loadGoogle() {
  const w = window as unknown as GoogleWindow;
  if (w.gtag) return;
  const dataLayer = (w.dataLayer = w.dataLayer || []);
  // gtag.js reads the queued `arguments` objects, not arrays.
  w.gtag = function gtag() { dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
  });
  w.gtag('js', new Date());
  w.gtag('config', GA4_ID);
  w.gtag('config', ADS_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);
}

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

function start() {
  if (isLiveHost()) loadGoogle();
  if (CLARITY_ID && !isBookingPage()) { maskForms(); loadClarity(CLARITY_ID); }
}

export function ConsentedAnalytics() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!isLiveHost() && !CLARITY_ID) return;
    const choice = localStorage.getItem(KEY);
    if (choice === 'granted') start();
    else if (!choice && !isBookingPage()) setAsk(true);
    if (!CLARITY_ID) return;
    const mo = new MutationObserver(maskForms);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  // The footer's "Analytics choice" link reopens the question, so consent can be withdrawn.
  useEffect(() => {
    const reopen = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.('[data-analytics-choice]')) setAsk(true);
    };
    document.addEventListener('click', reopen);
    return () => document.removeEventListener('click', reopen);
  }, []);

  if (!ask) return null;
  const decide = (v: 'granted' | 'denied') => {
    localStorage.setItem(KEY, v);
    setAsk(false);
    if (v === 'granted') start();
  };
  return (
    <div className="ms ms-consent" role="region" aria-label="Analytics choice">
      <p>
        May we count visits and taps on call, WhatsApp and booking with Google Analytics and Google Ads
        {CLARITY_ID ? ', and record anonymous page use (clicks and scrolling)' : ''}, to improve this website? No names,
        phone numbers or health details are sent, and forms are never recorded. <a href="/privacy-policy/">Privacy policy</a>
      </p>
      <div className="ms-btn-row">
        <button className="ms-btn ms-btn--primary" type="button" onClick={() => decide('granted')}>Allow</button>
        <button className="ms-btn ms-btn--secondary" type="button" onClick={() => decide('denied')}>No thanks</button>
      </div>
    </div>
  );
}
