'use client';

import { useEffect } from 'react';

/**
 * Measures the actions that bring patients (Fix Kit P2-07, F-Tracking-and-checks/ga4-events.js):
 *   click_to_call   tap on any tel: link
 *   whatsapp_click  tap on any wa.me / api.whatsapp.com link
 *   get_directions  tap on any Google Maps link
 *   form_start      first input in a form, once per form per page view
 *   generate_lead   booking form submitted (BookingForm dispatches "clinic:lead")
 *
 * This component loads NO third-party script. It only sends events when a consented
 * gtag (GA4 / Google Ads) is already present on window. Until the clinic adds GA4 behind
 * consent, every call is a no-op. No names, numbers or health concerns are ever sent.
 *
 * Set NEXT_PUBLIC_ADS_CONVERSION (e.g. "AW-16538695288/gAjTCOqyjrMdEPjsoc49") to also fire
 * the Google Ads conversion on call and WhatsApp taps.
 */
type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;

const ADS_CONVERSION = process.env.NEXT_PUBLIC_ADS_CONVERSION ?? '';

function send(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === 'function') gtag('event', name, params);
}

function adsConversion() {
  if (ADS_CONVERSION) send('conversion', { send_to: ADS_CONVERSION, value: 1.0, currency: 'INR' });
}

function whereIs(el: Element): string {
  // Website Kit v2 (brand edition): bottom-right WhatsApp button and the phone menu.
  if (el.closest('.ms-wa-fab')) return 'whatsapp_button';
  if (el.closest('.ms-menu-panel')) return 'menu';
  if (el.closest('.mobile-actions, .action-bar, .medicare-mobile-bar')) return 'action_bar';
  // Not every <header>: page sections have them too.
  if (el.closest('.ms-site-header, body > header')) return 'header';
  if (el.closest('.ms-site-footer, body > footer')) return 'footer';
  const section = el.closest('section[id]');
  return section ? section.id : 'page';
}

export function ConversionEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      const place = whereIs(a);
      if (href.startsWith('tel:')) {
        send('click_to_call', { link_location: place });
        adsConversion();
      } else if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
        send('whatsapp_click', { link_location: place });
        adsConversion();
      } else if (/google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl/.test(href)) {
        send('get_directions', { link_location: place });
      }
    };

    const started = new Set<string>();
    const onInput = (e: Event) => {
      const form = (e.target as HTMLInputElement | null)?.form;
      if (!form) return;
      const id = form.id || form.getAttribute('aria-label') || 'form';
      if (started.has(id)) return;
      started.add(id);
      send('form_start', { form_id: id });
    };

    const onLead = (e: Event) => {
      const d = (e as CustomEvent<{ form?: string; method?: string }>).detail ?? {};
      send('generate_lead', { form_id: d.form ?? 'booking', method: d.method ?? 'unknown', currency: 'INR', value: 1 });
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('input', onInput, true);
    document.addEventListener('clinic:lead', onLead);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('input', onInput, true);
      document.removeEventListener('clinic:lead', onLead);
    };
  }, []);

  return null;
}
