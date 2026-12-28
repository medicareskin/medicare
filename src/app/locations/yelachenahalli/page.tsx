import { Icon } from '@/components/brand/Icon';
import { ClinicStatus, HoursTable, ClinicMap } from '@/components/brand/ClinicWidgets';
import { BookingBand, Crumbs } from '@/components/brand/Sections';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { meta, jsonLd, clinicEntity } from '@/lib/metadata';
import { ContactQrPanel } from '@/components/ContactQrPanel';
import { areas } from '@/lib/areas';

export const metadata: Metadata = meta(
  'Dermatologist near Yelachenahalli Metro | Medicare Skin',
  'Find Medicare Skin & Cosmetic Clinic in Jyothi Layout, Kanakapura Main Road near Yelachenahalli Metro Station. Consultation with Dr. Sujay M (MBBS, DDVL).',
  '/locations/yelachenahalli/'
);

const CARE = [
  { href: '/treatments/skin/acne-treatment/', label: 'Acne care and scar revision' },
  { href: '/treatments/skin/pigmentation-treatment/', label: 'Melasma and Q-switched laser toning' },
  { href: '/treatments/hair/hair-loss-treatment/', label: 'Trichoscopy and hair thinning' },
  { href: '/treatments/laser/laser-hair-reduction/', label: 'Laser hair reduction' },
];

export default function ClinicLocation() {
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <div className="ms-container">
        <Crumbs current="Clinic location" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Clinic location</p>
          <h1>Medicare Skin near Yelachenahalli Metro</h1>
          <p className="ms-lead">
            Convenient dermatologist-led clinic serving Yelachenahalli, Kanakapura Road, JP Nagar, Banashankari, Konanakunte, and neighboring South Bengaluru areas.
          </p>
        </header>
      </div>
      <section className="ms-section ms-section--flush-top" aria-labelledby="visit-title">
        <div className="ms-container ms-visit">
          <div>
            <h2 id="visit-title">Address and hours</h2>
            <address className="ms-address"><strong>{brandClinic.name}</strong><br />{site.address}</address>
            <p>About 2 minutes&rsquo; walk from Yelachenahalli Metro Station (Green Line), near the back gate of Jyothi Kendriya Vidyalaya. {brandClinic.parking}.</p>
            <ClinicStatus />
            <HoursTable />
            <ul className="ms-contact-ways" data-hide-fab>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer"><Icon name="directions" /> Get directions in Google Maps</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><Icon name="chat" /> WhatsApp the clinic</a></li>
            </ul>
          </div>
          <ClinicMap />
        </div>
      </section>
      <section className="ms-section ms-tone-sand" aria-label="Care and nearby areas">
        <div className="ms-container ms-areas">
          <div>
            <h2>Dermatology and aesthetic care</h2>
            <ul className="ms-related">
              {CARE.map((c) => <li key={c.href}><Link href={c.href}>{c.label}<Icon name="chevron" /></Link></li>)}
            </ul>
          </div>
          <div>
            <h2>Directions from nearby areas</h2>
            <ul className="ms-related">
              {areas.map((a) => <li key={a.slug}><Link href={`/locations/${a.slug}/`}>{a.name}<Icon name="chevron" /></Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="ms-section" aria-label="Scan to WhatsApp or get directions">
        <div className="ms-container"><ContactQrPanel /></div>
      </section>
      <BookingBand />
    </div>
  );
}
