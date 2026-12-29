import type { Metadata } from 'next';
import { breadcrumbs, jsonLd, meta } from '@/lib/metadata';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import { Icon, WhatsAppIcon } from '@/components/brand/Icon';
import { ClinicStatus, HoursTable } from '@/components/brand/ClinicWidgets';
import { BrandBookingForm } from '@/components/brand/BrandBookingForm';
import { ConsultationFee, Crumbs } from '@/components/brand/Sections';

/* Booking page in the brand edition: the same form as the booking band, on its own page. */
export const metadata: Metadata = meta(
  'Book a Dermatologist Consultation | Medicare Skin Bengaluru',
  'Request a consultation with Dr. Sujay M (MBBS, DDVL) near Yelachenahalli Metro, Kanakapura Road, Bengaluru. We call you back to confirm a time. Call +91 92428 55707.',
  '/book-appointment/'
);

export default function BookingPage() {
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Book a consultation', path: '/book-appointment/' }])) }} />
      <div className="ms-container">
        <Crumbs current="Book a consultation" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Appointments</p>
          <h1>Book a consultation</h1>
          <p className="ms-lead">
            Send your details and we will call you to confirm a time with {brandClinic.doctor.name} ({brandClinic.doctor.qualifications}). For an appointment today, call{' '}
            <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>.
          </p>
          <div className="ms-hero__actions" data-hide-fab>
            <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
            <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><WhatsAppIcon /> Book on WhatsApp</a>
          </div>
        </header>
      </div>

      <section className="ms-section ms-section--flush-top" id="book" aria-label="Booking form">
        <div className="ms-container ms-book-grid">
          <div>
            <h2>Consultation hours</h2>
            <ClinicStatus />
            <HoursTable />
            <p className="ms-book__fee">
              <ConsultationFee /> Procedures and medicines are charged separately, and you get the cost in writing first.
            </p>
          </div>
          <div>
            <BrandBookingForm id="booking-page-form" />
          </div>
        </div>
      </section>
    </div>
  );
}
