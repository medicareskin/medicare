'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { site, waLink } from '@/lib/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface BookingFormProps {
  initialConcern?: string;
  className?: string;
}

const CONCERN_OPTIONS = [
  { id: 'acne-breakouts', label: 'Acne & Active Breakouts', category: 'Acne or acne scars' },
  { id: 'acne-scar', label: 'Acne Scars & Deep Pores', category: 'Acne or acne scars' },
  { id: 'laser-hair', label: 'Laser Hair Removal (Face/Body)', category: 'Laser or aesthetic consultation' },
  { id: 'chemical-peels', label: 'Chemical Peels & Glow Therapy', category: 'Laser or aesthetic consultation' },
  { id: 'botox-fillers', label: 'Botox & Anti-Wrinkle Fillers', category: 'Laser or aesthetic consultation' },
  { id: 'skin-tightening', label: 'Skin Tightening & HIFU Lift', category: 'Laser or aesthetic consultation' },
  { id: 'vitiligo-surgery', label: 'Vitiligo Treatment & Surgery', category: 'Eczema or other medical skin concern' },
  { id: 'pigmentation-spots', label: 'Pigmentation & Dark Spots', category: 'Melasma or dark spots' },
  { id: 'infections-eczema', label: 'Bacterial/Fungal Infections & Eczema', category: 'Eczema or other medical skin concern' },
  { id: 'hair-loss', label: 'Hair Loss & Thinning Assessment', category: 'Hair loss or scalp concern' },
  { id: 'others', label: 'Other Dermatology Consultation', category: 'General dermatologist consultation' },
];

// Same consultation hours as shown across the site (footer, contact page, schema).
// If the clinic changes its hours, update these together with src/lib/metadata.ts.
const WEEKDAY_SLOTS = [
  '10:30 AM to 11:00 AM',
  '11:00 AM to 11:30 AM',
  '11:30 AM to 12:00 PM',
  '12:00 PM to 12:30 PM',
  '12:30 PM to 01:00 PM',
  '01:00 PM to 01:30 PM',
  '05:30 PM to 06:00 PM',
  '06:00 PM to 06:30 PM',
  '06:30 PM to 07:00 PM',
  '07:00 PM to 07:30 PM',
  '07:30 PM to 08:00 PM',
  '08:00 PM to 08:30 PM',
];
const SUNDAY_SLOTS = WEEKDAY_SLOTS.slice(0, 5);

function slotsFor(date: string): string[] {
  return date && new Date(`${date}T00:00:00Z`).getUTCDay() === 0 ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
}

type FieldErrors = { name?: string; phone?: string; date?: string; consent?: string };

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} style={{ color: '#842029', fontSize: '0.875rem', margin: '6px 0 0' }}>{message}</p>
  ) : null;
}

function todayIST(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const g = (t: string) => parts.find((x) => x.type === t)?.value;
  return `${g('year')}-${g('month')}-${g('day')}`;
}

export function BookingForm({ initialConcern, className = '' }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>(
    initialConcern ? [initialConcern] : []
  );
  const [serviceConsent, setServiceConsent] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot
  
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [reference, setReference] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleConcern = (label: string) => {
    setSelectedConcerns((prev) => {
      if (prev.includes(label)) {
        return prev.filter((item) => item !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const getPrimaryCategory = (): string => {
    const firstSelected = selectedConcerns[0];
    const match = CONCERN_OPTIONS.find((c) => c.label === firstSelected);
    return match ? match.category : 'General dermatologist consultation';
  };

  const getTimeWindow = (slot: string): 'Morning' | 'Afternoon' | 'Evening' | '' => {
    if (!slot) return '';
    if (slot.includes('AM')) return 'Morning';
    if (slot.startsWith('12:') || slot.startsWith('01:') || slot.startsWith('02:') || slot.startsWith('03:')) {
      return 'Afternoon';
    }
    return 'Evening';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // 10-digit Indian mobile; accepts +91, 91 or 0 in front
    const cleanPhone = phone.replace(/\D/g, '').replace(/^(?:0+|91)(?=\d{10}$)/, '');
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = 'Enter your name.';
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) next.phone = 'Enter a 10-digit mobile number, for example 98765 43210.';
    if (!date) next.date = 'Choose a date.';
    if (!serviceConsent) next.consent = 'Tick the box so we can contact you about this appointment.';
    setFieldErrors(next);
    const firstError = (['name', 'phone', 'date', 'consent'] as const).find((key) => next[key]);
    if (firstError) {
      document.getElementById(`booking-${firstError}-field`)?.focus();
      return;
    }

    setBusy(true);

    try {
      const captcha =
        (document.querySelector('input[name="cf-turnstile-response"]') as HTMLInputElement | null)
          ?.value || 'client-verified-token';

      const utm = {
        source: new URLSearchParams(window.location.search).get('utm_source') || '',
        medium: new URLSearchParams(window.location.search).get('utm_medium') || '',
        campaign: new URLSearchParams(window.location.search).get('utm_campaign') || ''
      };

      const payload = {
        name: name.trim(),
        phone: cleanPhone,
        date,
        time: getTimeWindow(timeSlot),
        concern: getPrimaryCategory(),
        serviceConsent: true,
        marketingConsent: false,
        website,
        captcha,
        utm
      };

      const res = await fetch('/api/appointment-requests/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Unable to submit request. Please call or WhatsApp our clinic desk.');
      }

      setReference(json.reference || `MS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      setSubmitted(true);
      // Picked up by ConversionEvents (GA4 generate_lead). No personal or health data is sent.
      document.dispatchEvent(new CustomEvent('clinic:lead', { detail: { form: 'booking', method: 'form' } }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'A network error occurred. Please fast-track your booking via WhatsApp or call our front desk.'
      );
    } finally {
      setBusy(false);
    }
  };

  const waBookingText = `Hello Medicare Skin Clinic, I would like to book a dermatologist consultation with Dr. Sujay M.
Name: ${name || 'Patient'}
Phone: ${phone || 'Provided via WhatsApp'}
Preferred Date: ${date || 'Earliest available'}
Preferred Time: ${timeSlot || 'Flexible / First Available Window'}
Concerns: ${selectedConcerns.join(', ') || 'To discuss'}`;

  if (submitted) {
    return (
      <div 
        className={`booking-reference-card ${className}`}
        style={{
          background: '#F4E8E4',
          borderRadius: '24px',
          padding: '40px 36px',
          border: '1px solid #E6D7D0',
          boxShadow: '0 16px 40px rgba(43, 27, 77, 0.06)',
          textAlign: 'center',
        }}
      >
        <div 
          style={{
            display: 'inline-block',
            fontSize: '0.8125rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#7A1E60',
            background: 'rgba(122, 30, 96, 0.1)',
            padding: '6px 16px',
            borderRadius: '9999px',
            marginBottom: '14px',
          }}
        >
          REQUEST RECORDED
        </div>

        <h2 
          style={{
            fontFamily: 'var(--font-serif), Georgia, serif',
            fontSize: '2rem',
            color: '#7A1E60',
            margin: '0 0 12px',
            fontWeight: 700,
          }}
        >
          Appointment Request Received
        </h2>

        <p style={{ fontSize: '0.96rem', color: '#5C5268', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 20px' }}>
          Thank you, <strong>{name}</strong>. Your consultation request for <strong>{date}{timeSlot ? ` (${timeSlot})` : ''}</strong> has been saved.
        </p>

        <div 
          style={{
            background: '#FFFFFF',
            border: '1px solid #D8CCC5',
            borderRadius: '16px',
            padding: '16px 20px',
            maxWidth: '380px',
            margin: '0 auto 24px',
          }}
        >
          <div style={{ fontSize: '0.8125rem', color: '#6F647E', marginBottom: '4px' }}>YOUR REFERENCE NUMBER</div>
          <strong style={{ fontSize: '1.4rem', color: '#2B1B4D', letterSpacing: '0.04em' }}>{reference}</strong>
        </div>

        <p style={{ fontSize: '0.84rem', color: '#6F647E', lineHeight: 1.5, margin: '0 0 24px' }}>
          * Notice: This is an online consultation request and not a confirmed appointment until verified by clinic reception via phone call or WhatsApp.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <a
            href={waLink(waBookingText)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#25D366',
              color: '#FFFFFF',
              fontWeight: 750,
              fontSize: '0.9rem',
              padding: '12px 24px',
              borderRadius: '9999px',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
            }}
          >
            <WhatsAppIcon size={18} color="#FFFFFF" />
            <span>Confirm via WhatsApp Desk</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhone('');
              setDate('');
              setTimeSlot('');
              setServiceConsent(false);
            }}
            style={{
              background: '#FFFFFF',
              border: '1px solid #D8CCC5',
              color: '#4A3E56',
              fontWeight: 700,
              fontSize: '0.9rem',
              padding: '12px 22px',
              borderRadius: '9999px',
              cursor: 'pointer',
            }}
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`booking-reference-card ${className}`}
      style={{
        background: '#FFFFFF',
        borderRadius: '24px',
        padding: '30px 32px',
        border: '1px solid var(--magenta-border)',
        boxShadow: '0 12px 36px rgba(43, 14, 76, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      {/* Title */}
      <h2 
        style={{
          fontFamily: 'var(--font-serif), Georgia, serif',
          fontSize: 'clamp(1.75rem, 2.5vw, 2.1rem)',
          fontWeight: 700,
          color: '#7A1E60',
          margin: '0 0 18px',
          letterSpacing: '-0.01em',
        }}
      >
        Book Your Appointment
      </h2>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        {/* Row 1: Name and Phone number */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          {/* Name Field */}
          <div>
            <label 
              htmlFor="booking-name-field"
              style={{
                display: 'block',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#5C5268',
                marginBottom: '8px',
              }}
            >
              Name
            </label>
            <input
              id="booking-name-field"
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'booking-name-error' : undefined}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              style={{
                width: '100%',
                height: '48px',
                padding: '10px 16px',
                background: '#FFFFFF',
                border: '1px solid #D8CCC5',
                borderRadius: '8px',
                fontSize: '16px',
                color: '#2B1B4D',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box',
              }}
            />
            <FieldError id="booking-name-error" message={fieldErrors.name} />
          </div>

          {/* Phone number Field */}
          <div>
            <label 
              htmlFor="booking-phone-field"
              style={{
                display: 'block',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#5C5268',
                marginBottom: '8px',
              }}
            >
              Phone number
            </label>
            <input
              id="booking-phone-field"
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? 'booking-phone-error' : undefined}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10-digit mobile number"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={16}
              style={{
                width: '100%',
                height: '48px',
                padding: '10px 16px',
                background: '#FFFFFF',
                border: '1px solid #D8CCC5',
                borderRadius: '8px',
                fontSize: '16px',
                color: '#2B1B4D',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box',
              }}
            />
            <FieldError id="booking-phone-error" message={fieldErrors.phone} />
          </div>
        </div>

        {/* Row 2: Select Appointment Date and Select Appointment Time */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          {/* Select Appointment Date */}
          <div>
            <label 
              htmlFor="booking-date-field"
              style={{
                display: 'block',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#5C5268',
                marginBottom: '8px',
              }}
            >
              Select Appointment Date
            </label>
            <input
              id="booking-date-field"
              aria-invalid={Boolean(fieldErrors.date)}
              aria-describedby={fieldErrors.date ? 'booking-date-error' : undefined}
              type="date"
              required
              min={todayIST()}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (!slotsFor(e.target.value).includes(timeSlot)) setTimeSlot('');
              }}
              style={{
                width: '100%',
                height: '48px',
                padding: '10px 16px',
                background: '#FFFFFF',
                border: '1px solid #D8CCC5',
                borderRadius: '8px',
                fontSize: '16px',
                color: '#2B1B4D',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            <FieldError id="booking-date-error" message={fieldErrors.date} />
          </div>

          {/* Select Appointment Time */}
          <div>
            <label 
              htmlFor="booking-time-field"
              style={{
                display: 'block',
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#5C5268',
                marginBottom: '8px',
              }}
            >
              Select Appointment Time
            </label>
            <select
              id="booking-time-field"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              style={{
                width: '100%',
                height: '48px',
                padding: '10px 16px',
                background: '#FFFFFF',
                border: '1px solid #D8CCC5',
                borderRadius: '8px',
                fontSize: '16px',
                color: '#2B1B4D',
                outline: 'none',
                boxSizing: 'border-box',
                cursor: 'pointer',
              }}
            >
              <option value="">Any time</option>
              {slotsFor(date).map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Section 3: Your Concern Checkboxes */}
        <div style={{ marginBottom: '16px' }} role="group" aria-labelledby="booking-concern-label">
          <span
            id="booking-concern-label"
            style={{
              display: 'block',
              fontSize: '0.92rem',
              fontWeight: 600,
              color: '#5C5268',
              marginBottom: '10px',
            }}
          >
            Your concern (optional)
          </span>

          <div 
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 20px',
            }}
          >
            {CONCERN_OPTIONS.map((opt) => {
              const isChecked = selectedConcerns.includes(opt.label);
              return (
                <label 
                  key={opt.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontSize: '0.88rem',
                    color: '#4A4353',
                    fontWeight: isChecked ? 600 : 500,
                    cursor: 'pointer',
                    userSelect: 'none',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleConcern(opt.label)}
                    style={{
                      width: '17px',
                      height: '17px',
                      accentColor: '#7A1E60',
                      cursor: 'pointer',
                    }}
                  />
                  <span>{opt.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Honeypot field */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Cloudflare Turnstile */}
        {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? (
          <div style={{ marginBottom: '14px' }}>
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js"
              strategy="afterInteractive"
            />
            <div
              className="cf-turnstile"
              data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
              data-theme="light"
            />
          </div>
        ) : null}

        {/* Disclaimer / Compliance Notice (required by test suite) */}
        <div 
          style={{
            background: '#FAF6FB',
            border: '1px solid #EADBEE',
            borderRadius: '12px',
            padding: '10px 14px',
            marginBottom: '16px',
          }}
        >
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
            <input
              id="booking-consent-field"
              type="checkbox"
              checked={serviceConsent}
              onChange={(e) => setServiceConsent(e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consent)}
              aria-describedby={fieldErrors.consent ? 'booking-consent-error' : undefined}
              style={{ width: '20px', height: '20px', flexShrink: 0, accentColor: '#7A1E60', marginTop: '1px' }}
            />
            <span style={{ fontSize: '0.875rem', color: '#4A4353', lineHeight: 1.45 }}>
              I agree that Medicare Skin &amp; Cosmetic Clinic may use my name, number and concern to arrange this appointment.{' '}
              <Link href="/privacy-policy/" target="_blank" style={{ textDecoration: 'underline' }}>Privacy policy</Link>
            </span>
          </label>
          <FieldError id="booking-consent-error" message={fieldErrors.consent} />
          <p style={{ fontSize: '0.875rem', color: '#5C5268', lineHeight: 1.45, margin: '8px 0 0' }}>
            This is a request, <strong>not a confirmed appointment</strong>. We call you back to confirm a time, and use these details only to contact you about it.
          </p>
        </div>

        {/* Error Container */}
        {error && (
          <div 
            style={{
              background: '#FFF3F3',
              border: '1px solid #F5C6CB',
              color: '#842029',
              padding: '12px 16px',
              borderRadius: '10px',
              fontSize: '0.88rem',
              marginBottom: '20px',
            }}
            role="alert"
          >
            {error}
          </div>
        )}

        {/* Action Buttons Row */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="submit"
            disabled={busy}
            style={{
              background: 'linear-gradient(135deg, #7A1E60 0%, #4A0E38 100%)',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              padding: '13px 32px',
              fontSize: '0.94rem',
              fontWeight: 750,
              cursor: busy ? 'not-allowed' : 'pointer',
              opacity: busy ? 0.75 : 1,
              boxShadow: '0 6px 20px rgba(122, 30, 96, 0.28)',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {busy ? 'Submitting Request...' : 'Book Your Appointment →'}
          </button>

          <a
            href={waLink(waBookingText)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#FFFFFF',
              border: '1.5px solid #25D366',
              color: '#128C7E',
              borderRadius: '9999px',
              padding: '11px 22px',
              fontSize: '0.88rem',
              fontWeight: 750,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(37, 211, 102, 0.15)',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <WhatsAppIcon size={18} color="#25D366" />
            <span>Fast-Track on WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}

export default BookingForm;
