import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { breadcrumbs, clinicEntity, jsonLd, meta } from '@/lib/metadata';
import { brandClinic, hoursSummary, waHref } from '@/lib/brand-clinic';
import { Icon } from '@/components/brand/Icon';
import { ClinicStatus, HoursTable, MapOnDemand } from '@/components/brand/ClinicWidgets';
import { BookingBand, Crumbs, FaqList, faqSchema, type Faq } from '@/components/brand/Sections';
import { ContactQrPanel } from '@/components/ContactQrPanel';

/* Directions, hours and contact (Website Kit v2 page-contact.html). Map loads on tap. */
export const metadata: Metadata = meta(
  'Skin Clinic near Yelachenahalli Metro | Directions & Hours',
  "Medicare Skin & Cosmetic Clinic is 2 minutes' walk from Yelachenahalli Metro (Green Line), Kanakapura Main Road. Map, opening hours and how to book.",
  '/contact/'
);

const FAQS: Faq[] = [
  {
    q: 'Are you open on Sundays?',
    a: <>No. The clinic is open {hoursSummary[0].days}, {hoursSummary[0].time}, and is closed on Sundays.</>,
    text: `No. The clinic is open ${hoursSummary[0].days}, ${hoursSummary[0].time}, and is closed on Sundays.`,
  },
  {
    q: 'Do I need an appointment?',
    a: <>Booking means you won&rsquo;t wait long. Walk-ins are seen when Dr. Sujay has a free slot.</>,
    text: "Booking means you won't wait long. Walk-ins are seen when Dr. Sujay has a free slot.",
  },
  {
    q: 'Is there parking at the clinic?',
    a: <>Yes. {brandClinic.parking}.</>,
    text: `Yes. ${brandClinic.parking}.`,
  },
  {
    q: 'Which languages are spoken at the clinic?',
    a: <>{brandClinic.languages.join(', ')}.</>,
    text: `${brandClinic.languages.join(', ')}.`,
  },
  {
    q: 'How can I pay?',
    a: <>By {brandClinic.payment.slice(0, -1).join(', ')} or {brandClinic.payment.at(-1)}.</>,
    text: `By ${brandClinic.payment.slice(0, -1).join(', ')} or ${brandClinic.payment.at(-1)}.`,
  },
  {
    q: 'Which areas do patients come from?',
    a: <>Patients come from {brandClinic.nearbyAreas.join(', ')}, and by metro from across Bengaluru.</>,
    text: `Patients come from ${brandClinic.nearbyAreas.join(', ')}, and by metro from across Bengaluru.`,
  },
];

export default function ContactPage() {
  const a = brandClinic.address;
  const url = `${site.url}/contact/`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...clinicEntity, '@context': undefined },
      { '@type': 'ContactPage', '@id': `${url}#webpage`, url, name: 'Directions, hours and contact', about: { '@id': `${site.url}/#clinic` }, inLanguage: 'en-IN' },
      faqSchema(FAQS, url),
    ],
  };

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Directions and hours', path: '/contact/' }])) }} />
      <div className="ms-container">
        <Crumbs current="Directions, hours and contact" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Directions, hours and contact</p>
          <h1>Skin clinic near Yelachenahalli Metro</h1>
          <p className="ms-lead">
            {brandClinic.name} is near the back gate of Jyothi Kendriya Vidyalaya in Yelachenahalli, about 2 minutes&rsquo; walk from Yelachenahalli Metro (Green Line).
          </p>
        </header>
      </div>

      <section className="ms-section ms-section--flush-top" id="visit" aria-labelledby="visit-title">
        <div className="ms-container ms-visit">
          <div>
            <h2 id="visit-title">Address and hours</h2>
            <address className="ms-address">
              <strong>{brandClinic.name}</strong><br />
              {a.line1}<br />{a.line2}<br />{a.city} {a.pin}
            </address>
            <ClinicStatus />
            <HoursTable />
            <ul className="ms-contact-ways" data-hide-fab>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><Icon name="chat" /> WhatsApp the clinic</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer"><Icon name="directions" /> Get directions in Google Maps</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={`mailto:${brandClinic.email}`}><Icon name="arrow" /> {brandClinic.email}</a></li>
            </ul>
            <h3>Getting here</h3>
            <p><strong>By metro:</strong> Yelachenahalli station, Green Line. Leave towards Jyothi Layout; the clinic is about 2 minutes&rsquo; walk.</p>
            <p><strong>By road:</strong> off Kanakapura Main Road at Yelachenahalli, near the back gate of Jyothi Kendriya Vidyalaya. {brandClinic.parking}.</p>
            <h3>Good to know</h3>
            <dl className="ms-facts">
              <dt>Languages</dt><dd>{brandClinic.languages.join(', ')}</dd>
              <dt>Payment</dt><dd>{brandClinic.payment.join(', ')}</dd>
              <dt>Parking</dt><dd>{brandClinic.parking}</dd>
            </dl>
          </div>
          <MapOnDemand />
        </div>
      </section>

      <section className="ms-section ms-tone-sand" aria-labelledby="faq-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Questions</p>
            <h2 id="faq-title">Before you come</h2>
          </header>
          <FaqList items={FAQS} />
        </div>
      </section>

      <section className="ms-section" aria-label="Scan to call, WhatsApp or get directions">
        <div className="ms-container">
          <ContactQrPanel />
        </div>
      </section>

      <BookingBand />
    </div>
  );
}
