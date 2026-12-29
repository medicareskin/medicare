'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  bookingDays, brandClinic, clinicNow, concernGroups, GENERAL_CONCERN, windowsFor,
} from '@/lib/brand-clinic';
import { WhatsAppIcon } from './Icon';

/**
 * Website Kit v2 booking form, wired to this site's appointment API
 * (/api/appointment-requests: Turnstile, rate limit, Supabase).
 * - visible labels, 16px fields (no iPhone zoom), messages under each field
 * - real 10-digit Indian mobile check; +91 / 0 in front is accepted
 * - days and time windows come from the clinic hours in src/lib/brand-clinic.ts
 * - consent box is never pre-ticked
 * - if the API is not configured or fails, the details go to WhatsApp instead
 * It is a request, not a confirmed appointment: the clinic calls back to confirm.
 */
type Mode = 'sent' | 'failed' | 'bot';
type Errors = Partial<Record<'name' | 'phone' | 'concern' | 'day' | 'time' | 'consent', string>>;

const MOBILE = /^[6-9]\d{9}$/;
const normalisePhone = (v: string) => {
  let d = v.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
};
const allConcerns = [...concernGroups.flatMap((g) => g.options), GENERAL_CONCERN];

export function BrandBookingForm({ id = 'booking-form', defaultConcern = '' }: { id?: string; defaultConcern?: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState(defaultConcern);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [days, setDays] = useState<{ iso: string; label: string }[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ mode: Mode; reference?: string; summary: string; wa: string } | null>(null);
  const doneTitle = useRef<HTMLHeadingElement>(null);
  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // Day list depends on "now" in clinic time: build it in the browser only.
  useEffect(() => setDays(bookingDays()), []);

  // Pre-select a concern from ?concern=... or from a clicked <a data-concern="...">.
  useEffect(() => {
    const pick = (want: string | null) => {
      if (want && allConcerns.some((c) => c.text === want)) setConcern(want);
    };
    try { pick(new URLSearchParams(location.search).get('concern')); } catch { /* old browser */ }
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('[data-concern]');
      if (link) pick(link.getAttribute('data-concern'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => { if (done) doneTitle.current?.focus(); }, [done]);

  const now = typeof window === 'undefined' ? null : clinicNow();
  const windows = day ? windowsFor(day, now && day === now.iso ? now.minutes + 30 : -1) : [];

  const clear = (k: keyof Errors) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));
  const describedBy = (k: keyof Errors, extra?: string) =>
    [extra, errors[k] ? `${id}-${k}-error` : ''].filter(Boolean).join(' ') || undefined;
  const Err = ({ k }: { k: keyof Errors }) =>
    errors[k] ? <p className="ms-field__error" id={`${id}-${k}-error`}>{errors[k]}</p> : null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = normalisePhone(phone);
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!MOBILE.test(digits)) next.phone = 'Enter a 10-digit mobile number, for example 98765 43210.';
    if (!concern) next.concern = 'Choose what you need help with, or “Not sure, general consultation”.';
    if (!day) next.day = 'Choose a day.';
    else if (!time) next.time = 'Choose a time.';
    if (!consent) next.consent = 'Please tick this box so we can contact you about the appointment.';
    setErrors(next);
    const first = (['name', 'phone', 'concern', 'day', 'time', 'consent'] as const).find((k) => next[k]);
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }

    setPhone(digits);
    const dayLabel = days.find((d) => d.iso === day)?.label ?? day;
    const win = windows.find((w) => w.label === time);
    const summary = `${dayLabel}, ${time}`;
    const wa = `https://wa.me/${brandClinic.whatsappNumber}?text=${encodeURIComponent(
      `Hello, I would like to book an appointment.\nName: ${name.trim()}\nConcern: ${concern}\nPreferred: ${summary}`
    )}`;
    if (website) { setDone({ mode: 'bot', summary, wa }); return; } // honeypot: quietly stop

    setBusy(true);
    try {
      const params = new URLSearchParams(location.search);
      const captcha =
        (document.querySelector(`#${id} input[name="cf-turnstile-response"]`) as HTMLInputElement | null)?.value || '';
      const res = await fetch('/api/appointment-requests/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: digits,
          date: day,
          time: win?.api ?? '',
          concern: allConcerns.find((c) => c.text === concern)?.api ?? GENERAL_CONCERN.api,
          serviceConsent: true,
          marketingConsent: false,
          website,
          captcha: captcha || 'missing',
          utm: {
            source: params.get('utm_source') || '',
            medium: params.get('utm_medium') || '',
            campaign: params.get('utm_campaign') || '',
          },
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { reference?: string };
      if (!res.ok) throw new Error(String(res.status));
      setDone({ mode: 'sent', reference: json.reference, summary, wa });
      document.dispatchEvent(new CustomEvent('clinic:lead', { detail: { form: id, method: 'form' } }));
    } catch {
      setDone({ mode: 'failed', summary, wa });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const title =
      done.mode === 'failed' ? 'One more step: send it on WhatsApp' : 'Request received';
    const text =
      done.mode === 'sent'
        ? `Thank you, ${name.trim()}. We will call ${phone} during clinic hours to confirm a time for ${done.summary}. This is a request, not a confirmed appointment.${done.reference ? ` Your reference: ${done.reference}.` : ''}`
        : done.mode === 'failed'
          ? `Online requests are not reaching the clinic right now. Send these details on WhatsApp and we will reply with a confirmed time, or call ${brandClinic.phoneDisplay}. Your details are already filled in.`
          : 'We will be in touch.';
    return (
      <div className="ms-form ms-tone-porcelain ms-form-done" role="status" aria-live="polite">
        <h3 ref={doneTitle} tabIndex={-1}>{title}</h3>
        <p>{text}</p>
        <div className="ms-btn-row">
          {done.mode === 'failed' && (
            <a className="ms-btn ms-btn--whatsapp" href={done.wa} target="_blank" rel="noopener noreferrer"
              onClick={() => document.dispatchEvent(new CustomEvent('clinic:lead', { detail: { form: id, method: 'whatsapp' } }))}>
              <WhatsAppIcon /> Send on WhatsApp
            </a>
          )}
          <button className="ms-btn ms-btn--secondary" type="button" onClick={() => setDone(null)}>Change details</button>
        </div>
      </div>
    );
  }

  return (
    <form className="ms-form ms-tone-porcelain" id={id} data-clarity-mask="true" noValidate onSubmit={onSubmit} aria-label="Book a consultation">
      <div className="ms-field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input className="ms-input" id={`${id}-name`} name="firstname" type="text" autoComplete="name" autoCapitalize="words"
          required value={name} onChange={(e) => { setName(e.target.value); clear('name'); }}
          aria-invalid={errors.name ? true : undefined} aria-describedby={describedBy('name')} />
        <Err k="name" />
      </div>
      <div className="ms-field">
        <label htmlFor={`${id}-phone`}>Mobile number</label>
        <span className="ms-field__hint" id={`${id}-phone-hint`}>10 digits. We will call or WhatsApp you on this number.</span>
        <input className="ms-input" id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel"
          required value={phone} onChange={(e) => { setPhone(e.target.value); clear('phone'); }}
          aria-invalid={errors.phone ? true : undefined} aria-describedby={describedBy('phone', `${id}-phone-hint`)} />
        <Err k="phone" />
      </div>
      <div className="ms-field">
        <label htmlFor={`${id}-concern`}>What would you like help with?</label>
        <select className="ms-select" id={`${id}-concern`} name="concern" required value={concern}
          onChange={(e) => { setConcern(e.target.value); clear('concern'); }}
          aria-invalid={errors.concern ? true : undefined} aria-describedby={describedBy('concern')}>
          <option value="">Choose one</option>
          {concernGroups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => <option key={o.text}>{o.text}</option>)}
            </optgroup>
          ))}
          <option>{GENERAL_CONCERN.text}</option>
        </select>
        <Err k="concern" />
      </div>
      <div className="ms-field-row">
        <div className="ms-field">
          <label htmlFor={`${id}-day`}>Preferred day</label>
          <select className="ms-select" id={`${id}-day`} name="appointment_date" required value={day}
            onChange={(e) => { setDay(e.target.value); setTime(''); clear('day'); }}
            aria-invalid={errors.day ? true : undefined} aria-describedby={describedBy('day')}>
            <option value="">Choose a day</option>
            {days.map((d) => <option key={d.iso} value={d.iso}>{d.label}</option>)}
          </select>
          <Err k="day" />
        </div>
        <div className="ms-field">
          <label htmlFor={`${id}-time`}>Preferred time</label>
          <select className="ms-select" id={`${id}-time`} name="appointment_time" required value={time} disabled={!day}
            onChange={(e) => { setTime(e.target.value); clear('time'); }}
            aria-invalid={errors.time ? true : undefined} aria-describedby={describedBy('time')}>
            <option value="">Choose a time</option>
            {windows.map((w) => <option key={w.label} value={w.label}>{w.label}</option>)}
          </select>
          <Err k="time" />
        </div>
      </div>
      <div className="ms-hp-field" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="b_website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {turnstileKey ? (
        <div className="ms-field">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
          <div className="cf-turnstile" data-sitekey={turnstileKey} data-theme="light" />
        </div>
      ) : null}
      <div className="ms-field">
        <div className="ms-check">
          <input type="checkbox" id={`${id}-consent`} name="consent" value="yes" required checked={consent}
            onChange={(e) => { setConsent(e.target.checked); clear('consent'); }}
            aria-invalid={errors.consent ? true : undefined} aria-describedby={describedBy('consent')} />
          <label htmlFor={`${id}-consent`}>
            I agree that {brandClinic.name} may use my name, number and concern to arrange this appointment. <a href="/privacy-policy/">Privacy policy</a>
          </label>
        </div>
        <Err k="consent" />
      </div>
      <button className="ms-btn ms-btn--primary ms-btn--block" type="submit" disabled={busy}>
        {busy ? 'Sending…' : 'Request consultation'}
      </button>
      <p className="ms-form__note">This is a request, not a confirmed appointment: we call you to confirm a time. We only use these details to contact you about this appointment.</p>
    </form>
  );
}
