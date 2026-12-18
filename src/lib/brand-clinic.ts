/**
 * ONE place for the clinic facts used by the brand-edition pages
 * (port of Website Kit v2 `clinic-config.js` + the time helpers in `medicare.js`).
 *
 * The "open now" line, hours tables, booking day/time lists and WhatsApp
 * messages all read from here. The same facts must appear word for word on
 * Google Business Profile and every directory (kit E-Local-SEO/nap-and-hours-master.md).
 *
 * HOURS: these are the consultation hours already published on this site
 * (schema in src/lib/metadata.ts and the booking schedule). Google Business
 * Profile showed Mon-Sat 10 am-6 pm on 17 Dec 2026, so the clinic must
 * confirm one set of hours and update Google, this file and the schema together.
 */
import { site } from './site';
import { clinic as facts } from './clinic-facts';

export type Slot = [string, string];

export const brandClinic = {
  name: site.name,
  nameKannada: 'ಮೆಡಿಕೇರ್ ಚರ್ಮ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ ಕ್ಲಿನಿಕ್',
  doctor: {
    name: 'Dr. Sujay M',
    qualifications: 'MBBS, DDVL',
    kmc: facts.medicalRegistration?.number ?? '',
    practisingSince: facts.medicalSchool?.graduationYear ?? 2005,
    school: 'Bangalore Medical College',
  },
  phoneDisplay: '+91\u00A092428\u00A055707',
  phoneLink: `tel:${site.phoneE164}`,
  whatsappNumber: site.whatsappNumber,
  email: site.email,
  address: {
    line1: '2nd Main, 2nd Cross, Jyothi Layout',
    line2: 'Yelachenahalli, Kanakapura Main Road',
    city: 'Bengaluru, Karnataka',
    pin: '560078',
    landmark: "Near the back gate of Jyothi Kendriya Vidyalaya, about 2 minutes' walk from Yelachenahalli Metro (Green Line)",
  },
  map: {
    lat: 12.8943407,
    lng: 77.5712319,
    placeUrl: 'https://www.google.com/maps?cid=13339308734151430524',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.8943407,77.5712319',
    embedUrl: 'https://www.google.com/maps?q=12.8943407,77.5712319&z=17&output=embed',
  },
  timeZone: 'Asia/Kolkata',
  /** 0 = Sunday ... 6 = Saturday, 24-hour "HH:MM". Empty list = closed. */
  hours: {
    0: [['10:30', '13:00']],
    1: [['10:30', '13:30'], ['17:30', '20:30']],
    2: [['10:30', '13:30'], ['17:30', '20:30']],
    3: [['10:30', '13:30'], ['17:30', '20:30']],
    4: [['10:30', '13:30'], ['17:30', '20:30']],
    5: [['10:30', '13:30'], ['17:30', '20:30']],
    6: [['10:30', '13:30'], ['17:30', '20:30']],
  } as Record<number, Slot[]>,
  /** Sunday consultations are by prior appointment only. */
  sundayNote: 'by prior appointment',
  closedDates: ['2026-12-25', '2027-01-01'],
  /** `api` is the value the appointment API accepts for preferred_window. */
  bookingWindows: [
    { from: '10:30', to: '13:30', label: 'Morning, 10:30 am to 1:30 pm', api: 'Morning' },
    { from: '17:30', to: '20:30', label: 'Evening, 5:30 pm to 8:30 pm', api: 'Evening' },
  ],
  bookingDaysAhead: 10,
  links: {
    googleReviews: site.googleReviewsUrl,
    instagram: site.instagramUrl,
    practo: 'https://www.practo.com/bangalore/clinic/medicare-skin-cosmetic-clinic-jp-nagar-1-phase-1',
  },
  nearbyAreas: ['Yelachenahalli', 'Konanakunte', 'JP Nagar', 'Kumaraswamy Layout', 'Uttarahalli', 'Banashankari'],
} as const;

export const waHref = (topic?: string) =>
  `https://wa.me/${brandClinic.whatsappNumber}?text=${encodeURIComponent(
    topic ? `Hello, I have a question about ${topic}.` : 'Hello, I would like to book an appointment.'
  )}`;

/* ---------------- time helpers (always in clinic time) ---------------- */
export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function clinicNow(date: Date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: brandClinic.timeZone, weekday: 'short', year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(date);
  const o: Record<string, string> = {};
  parts.forEach((p) => { o[p.type] = p.value; });
  return {
    day: DAY_SHORT.indexOf(o.weekday),
    minutes: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10),
    iso: `${o.year}-${o.month}-${o.day}`,
  };
}

export const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':'); return parseInt(h, 10) * 60 + parseInt(m, 10); };

/** 600 -> "10 am", 1110 -> "6:30 pm" */
export function fmtTime(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${m < 10 ? '0' : ''}${m}` : ''} ${h >= 12 ? 'pm' : 'am'}`;
}

export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const weekdayOf = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

export function slotsFor(iso: string): [number, number][] {
  if ((brandClinic.closedDates as readonly string[]).includes(iso)) return [];
  return (brandClinic.hours[weekdayOf(iso)] || []).map(([a, b]) => [toMin(a), toMin(b)]);
}

export const formatSlots = (slots: readonly Slot[]) =>
  slots.length ? slots.map(([a, b]) => `${fmtTime(toMin(a))} to ${fmtTime(toMin(b))}`).join(', ') : 'Closed';

/** Static summary for server-rendered text (footer, fallbacks). */
export const hoursSummary = [
  { days: 'Monday to Saturday', time: formatSlots(brandClinic.hours[1]) },
  { days: 'Sunday', time: `${formatSlots(brandClinic.hours[0])}, ${brandClinic.sundayNote}` },
];

export function statusText(date?: Date): { open: boolean; text: string } {
  const now = clinicNow(date);
  for (const [a, b] of slotsFor(now.iso)) {
    if (now.minutes >= a && now.minutes < b) return { open: true, text: `Open now, closes at ${fmtTime(b)}` };
  }
  for (let d = 0; d < 14; d++) {
    const iso = addDays(now.iso, d);
    for (const [a] of slotsFor(iso)) {
      if (d > 0 || a > now.minutes) {
        const when = d === 0 ? 'today' : d === 1 ? 'tomorrow' : DAY_LONG[weekdayOf(iso)];
        return { open: false, text: `Closed now. Opens ${when} at ${fmtTime(a)}` };
      }
    }
  }
  return { open: false, text: 'Call us for timings' };
}

/** Booking windows that fall inside the day's hours (and not in the past). */
export function windowsFor(iso: string, notBefore: number) {
  const slots = slotsFor(iso);
  return brandClinic.bookingWindows.filter((w) => {
    const from = toMin(w.from), to = toMin(w.to);
    if (to <= notBefore) return false;
    return slots.some(([a, b]) => from < b && to > a);
  });
}

export function bookingDays(date?: Date) {
  const now = clinicNow(date);
  const out: { iso: string; label: string }[] = [];
  for (let d = 0; d < 21 && out.length < brandClinic.bookingDaysAhead; d++) {
    const iso = addDays(now.iso, d);
    if (!windowsFor(iso, d === 0 ? now.minutes + 30 : -1).length) continue;
    const dt = new Date(`${iso}T12:00:00Z`);
    const base = `${DAY_SHORT[dt.getUTCDay()]} ${dt.getUTCDate()} ${MONTH[dt.getUTCMonth()]}`;
    out.push({ iso, label: d === 0 ? `Today, ${base}` : d === 1 ? `Tomorrow, ${base}` : base });
  }
  return out;
}

/* ---------------- shared content ---------------- */
/** Kit page-plan concerns, linked to this site's canonical treatment routes. */
export const finderGroups = [
  {
    name: 'Face',
    items: [
      { name: 'Acne and pimples', desc: 'Breakouts, blackheads and oily skin', href: '/treatments/skin/acne-treatment/' },
      { name: 'Acne scars', desc: 'Pitted or uneven skin left after acne', href: '/treatments/skin/acne-scar-treatment/' },
      { name: 'Pigmentation and melasma', desc: 'Dark patches, tanning, uneven skin tone', href: '/treatments/skin/pigmentation-treatment/' },
      { name: 'Chemical peels', desc: 'For tanning, marks and dull, uneven skin', href: '/treatments/skin/chemical-peels/' },
      { name: 'Skin tightening', desc: 'HIFU and RF for early sagging of the face and neck', href: '/treatments/aesthetics/mnrf/' },
    ],
  },
  {
    name: 'Skin',
    items: [
      { name: 'Skin allergy and itching', desc: 'Rashes, hives, reactions to soaps, cosmetics or medicines', href: '/treatments/medical-dermatology/skin-allergies/' },
      { name: 'Eczema and dermatitis', desc: 'Dry, cracked, itchy skin that flares up', href: '/treatments/medical-dermatology/eczema/' },
      { name: 'Vitiligo', desc: 'White patches: medical treatment, and grafting for stable patches', href: '/treatments/medical-dermatology/vitiligo/' },
    ],
  },
  {
    name: 'Body',
    items: [
      { name: 'Unwanted hair', desc: 'Laser hair reduction for face and body, including PCOS', href: '/treatments/laser/laser-hair-reduction/' },
      { name: 'Fungal infections', desc: 'Ringworm, candida and itchy patches that keep coming back', href: '/treatments/medical-dermatology/fungal-infections/' },
      { name: 'Warts, skin tags and moles', desc: 'Examined first, then removed in the clinic', href: '/treatments/medical-dermatology/mole-evaluation/' },
    ],
  },
  {
    name: 'Hair',
    items: [
      { name: 'Hair fall and thinning', desc: 'Finding the cause first, then treatment, including PRP', href: '/treatments/hair/hair-loss-treatment/' },
      { name: 'Dandruff and itchy scalp', desc: 'Flaking, redness and scalp infections', href: '/treatments/hair/dandruff-scalp/' },
    ],
  },
] as const;

/**
 * Booking-form concerns, grouped as in the kit. `api` maps each one to a
 * category the appointment API accepts (src/app/api/appointment-requests).
 */
export const concernGroups: { label: string; options: { text: string; api: string }[] }[] = [
  { label: 'Face', options: [
    { text: 'Acne or pimples', api: 'Acne or acne scars' },
    { text: 'Acne scars', api: 'Acne or acne scars' },
    { text: 'Pigmentation, melasma or tan', api: 'Melasma or dark spots' },
    { text: 'Chemical peel', api: 'Laser or aesthetic consultation' },
    { text: 'Skin tightening (HIFU or RF)', api: 'Laser or aesthetic consultation' },
  ] },
  { label: 'Skin', options: [
    { text: 'Skin allergy or itching', api: 'Eczema or other medical skin concern' },
    { text: 'Eczema or dermatitis', api: 'Eczema or other medical skin concern' },
    { text: 'Vitiligo (white patches)', api: 'Eczema or other medical skin concern' },
  ] },
  { label: 'Body', options: [
    { text: 'Unwanted hair (laser)', api: 'Laser or aesthetic consultation' },
    { text: 'Fungal infection', api: 'Eczema or other medical skin concern' },
    { text: 'Warts, skin tags or moles', api: 'Eczema or other medical skin concern' },
  ] },
  { label: 'Hair', options: [
    { text: 'Hair fall or thinning', api: 'Hair loss or scalp concern' },
    { text: 'Dandruff or scalp problem', api: 'Hair loss or scalp concern' },
  ] },
];
export const GENERAL_CONCERN = { text: 'Not sure, general consultation', api: 'General dermatologist consultation' };

/** Usual sessions/gap/downtime from the kit (sample content: Dr. Sujay must approve). */
export const signatureTreatments = [
  { id: 'acne-scar', name: 'Acne scar treatment', href: '/treatments/skin/acne-scar-treatment/', note: 'Subcision, microneedling RF, fractional laser',
    desc: 'Subcision, microneedling radiofrequency and fractional laser, combined according to the type of scars.',
    sessions: '3 to 6', gap: '4 to 6 weeks', downtime: 'Redness for 2 to 5 days', downtimeLong: 'Redness 2 to 5 days; bruising after subcision up to 2 weeks' },
  { id: 'laser-hair', name: 'Laser hair reduction', href: '/treatments/laser/laser-hair-reduction/', note: 'Face or body, per area',
    desc: 'For the face and body, including unwanted hair linked to PCOS.',
    sessions: '6 to 8', gap: '4 to 6 weeks', downtime: 'Redness for a few hours', downtimeLong: 'Redness for a few hours' },
  { id: 'chemical-peel', name: 'Chemical peels', href: '/treatments/skin/chemical-peels/', note: 'Tanning, marks, uneven tone',
    desc: 'For tanning, acne marks and uneven tone. The peel and its strength are chosen after examining your skin.',
    sessions: '4 to 6', gap: '2 to 4 weeks', downtime: 'Light peeling for 2 to 5 days', downtimeLong: 'Light peeling 2 to 5 days' },
  { id: 'prp-hair', name: 'PRP for hair thinning', href: '/treatments/hair/prp-gfc/', note: 'After the cause of hair fall is checked',
    desc: 'Platelet-rich plasma from your own blood, used once the cause of hair fall has been checked.',
    sessions: '3 to 4, then occasional top-ups', gap: 'About 4 weeks', downtime: 'Scalp tenderness for a day', downtimeLong: 'Scalp tenderness for a day' },
  { id: 'hifu-rf', name: 'HIFU and RF skin tightening', href: '/treatments/aesthetics/mnrf/', note: 'Face and neck',
    desc: 'Non-surgical tightening for early sagging of the face and neck.',
    sessions: 'Usually 1', gap: 'Repeat after about a year if needed', downtime: 'Mild redness or tenderness for a few days', downtimeLong: 'Mild redness or tenderness for a few days' },
] as const;
