import Link from 'next/link';
import type { ReactNode } from 'react';
import { brandClinic, hoursSummary } from '@/lib/brand-clinic';
import { publicAreas } from '@/lib/areas';
import { locationsHub, publicRoutes } from '@/lib/content/routes';
import { approvedFeeLabel } from '@/lib/pricing';
import { BrandBookingForm } from './BrandBookingForm';

/** Consultation fee sentence: the approved fee, or a plain promise until one is approved. */
export function ConsultationFee() {
  const fee = approvedFeeLabel('consultation');
  return fee
    ? <>Consultation fee {fee}.</>
    : <>We tell you the consultation fee when we confirm your time.</>;
}

/** Booking band on midnight-indigo (id="book": the WhatsApp button hides while it is on screen). */
export function BookingBand({ defaultConcern }: { defaultConcern?: string }) {
  return (
    <section className="ms-section ms-tone-indigo ms-book" id="book" aria-labelledby="book-title">
      <div className="ms-container ms-book-grid">
        <header className="ms-section-head">
          <p className="ms-eyebrow">Appointments</p>
          <h2 id="book-title">Book a consultation</h2>
          <p>
            Send your details and we will call you to confirm a time. For an appointment today, call{' '}
            <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>.
          </p>
          <p className="ms-book__fee">
            <ConsultationFee /> Procedures and medicines are charged separately, and you get the cost in writing first.
          </p>
        </header>
        <div>
          <BrandBookingForm defaultConcern={defaultConcern} />
        </div>
      </div>
    </section>
  );
}

export type Faq = { q: string; a: ReactNode; text: string };

/** Native <details> FAQ: works without JavaScript. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="ms-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <div><p>{f.a}</p></div>
        </details>
      ))}
    </div>
  );
}

export const faqSchema = (items: Faq[], url: string) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.text } })),
});

export function Crumbs({ current }: { current: string }) {
  return (
    <nav className="ms-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><span aria-current="page">{current}</span></li>
      </ol>
    </nav>
  );
}

/** Footer on midnight-indigo. Real links only. */
export function BrandFooter() {
  const a = brandClinic.address;
  return (
    <footer className="ms ms-site-footer ms-tone-indigo">
      <div className="ms-container">
        <div className="ms-footer-top">
          <div>
            <img className="ms-footer-logo" src="/brand/logo-medicare-skin-reversed-ivory.png" width={560} height={389}
              alt={brandClinic.name} loading="lazy" decoding="async" />
            <p className="ms-footer-name-kn" lang="kn">{brandClinic.nameKannada}</p>
          </div>
          <div className="ms-footer-grid">
            <div>
              <h2>Visit</h2>
              <address>{a.line1}, {a.line2}, {a.city} {a.pin}</address>
              <p><a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a><br /><a className="ms-footer-email" href={`mailto:${brandClinic.email}`}>{brandClinic.email}</a></p>
            </div>
            <div>
              <h2>Treatments</h2>
              <ul>
                <li><Link href="/treatments/skin/acne-scar-treatment/">Acne scars</Link></li>
                <li><Link href="/treatments/skin/pigmentation-treatment/">Pigmentation and melasma</Link></li>
                <li><Link href="/treatments/medical-dermatology/skin-allergies/">Skin allergy and itching</Link></li>
                <li><Link href="/treatments/laser/laser-hair-reduction/">Laser hair reduction</Link></li>
                <li><Link href="/treatments/hair/hair-loss-treatment/">Hair fall</Link></li>
                <li><Link href="/treatments/hair/prp-gfc/">PRP for hair thinning</Link></li>
                <li><Link href="/treatments/clinical-dermatology/">Clinical dermatology</Link></li>
                <li><Link href="/treatments/aesthetic-dermatology/">Aesthetic dermatology</Link></li>
                <li><Link href="/treatments/cosmetic-procedures/">Cosmetic procedures</Link></li>
                <li><Link href="/treatments/hair/">Hair treatments</Link></li>
                <li><Link href="/concerns/">Skin and hair concerns</Link></li>
                <li><Link href="/treatments/">All treatments</Link></li>
              </ul>
            </div>
            <div>
              <h2>Clinic</h2>
              <ul>
                <li><Link href="/doctors/dr-sujay-m/">Dr. Sujay M</Link></li>
                <li><Link href="/about/">About the clinic</Link></li>
                <li><Link href="/fees/">Fees and sessions</Link></li>
                <li><Link href="/blog/">Patient guides</Link></li>
                <li><Link href="/contact/">Directions and hours</Link></li>
                <li><Link href="/blog/laser-vs-hydrafacial/">Laser or HydraFacial</Link></li>
                <li><Link href="/patient-information/">Patient information</Link></li>
                <li><Link href="/faqs/">Questions</Link></li>
                <li><a href={brandClinic.links.googleReviews} target="_blank" rel="noopener noreferrer">Google reviews</a></li>
                <li><a href={brandClinic.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h2>Hours</h2>
              <p>{hoursSummary.map((h) => <span key={h.days}>{h.days}<br />{h.time}<br /></span>)}</p>
              <h2>Nearby areas</h2>
              <ul>
                <li><Link href="/locations/yelachenahalli/">Yelachenahalli (clinic)</Link></li>
                {publicAreas.map((a) => <li key={a.slug}><Link href={`/locations/${a.slug}/`}>{a.name}</Link></li>)}
                {publicRoutes.map((r) => <li key={r.path}><Link href={r.path}>{r.label}</Link></li>)}
                {locationsHub.live && <li><Link href={locationsHub.path}>{locationsHub.label}</Link></li>}
              </ul>
            </div>
          </div>
        </div>
        <div className="ms-footer-legal">
          <p>
            Medical information on this site is general and reviewed by {brandClinic.doctor.name} ({brandClinic.doctor.qualifications})
            {brandClinic.doctor.kmc ? `, Karnataka Medical Council Reg. No. ${brandClinic.doctor.kmc}` : ''}. It does not replace an examination.
          </p>
          <p>
            <Link href="/privacy-policy/">Privacy policy</Link> &nbsp; <Link href="/terms/">Terms of use</Link> &nbsp;{' '}
            <Link href="/medical-disclaimer/">Medical disclaimer</Link> &nbsp; <Link href="/editorial-policy/">Editorial policy</Link> &nbsp;{' '}
            <Link href="/cancellation-policy/">Cancellation policy</Link> &nbsp;{' '}
            <button className="ms-footer-choice" type="button" data-analytics-choice>Analytics choice</button>
          </p>
          <p>&copy; {new Date().getFullYear()} {brandClinic.name}</p>
        </div>
      </div>
    </footer>
  );
}
