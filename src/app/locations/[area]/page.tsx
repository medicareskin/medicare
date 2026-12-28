import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/brand/Icon';
import { ClinicMap } from '@/components/brand/ClinicWidgets';
import { BookingBand, Crumbs, FaqList } from '@/components/brand/Sections';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import { site } from '@/lib/site';
import { clinic } from '@/lib/clinic-facts';
import { meta, jsonLd, clinicEntity, longDate } from '@/lib/metadata';
import { areas, findArea, AREAS_LAST_UPDATED } from '@/lib/areas';

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const a = findArea(area);
  return a ? meta(a.title, a.description, `/locations/${a.slug}/`) : {};
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const area = findArea(slug);
  if (!area) notFound();

  const pageUrl = `${site.url}/locations/${area.slug}/`;
  const nearby = area.nearby.map(findArea).filter((a): a is NonNullable<typeof a> => Boolean(a));

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: area.title,
      description: area.description,
      inLanguage: 'en-IN',
      dateModified: AREAS_LAST_UPDATED,
      about: { '@id': `${site.url}/#clinic` },
      spatialCoverage: { '@type': 'Place', name: `${area.name}, Bengaluru` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.area-quick-answer'] },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Clinic location', item: `${site.url}/locations/yelachenahalli/` },
        { '@type': 'ListItem', position: 3, name: `Patients from ${area.name}`, item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': graph }) }}
      />
      <div className="ms-container">
        <Crumbs trail={[{ label: 'Clinic location', href: '/locations/yelachenahalli/' }]} current={`Patients from ${area.name}`} />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">For patients from {area.name}</p>
          <h1>Dermatologist near {area.name}, Bengaluru</h1>
          <p className="ms-lead area-quick-answer">{area.quickAnswer}</p>
          <div className="ms-hero__actions"><a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a></div>
        </header>
      </div>
      <section className="ms-section ms-section--flush-top" aria-labelledby="reach-title">
        <div className="ms-container ms-visit">
          <div>
            <h2 id="reach-title">How to reach us from {area.name}</h2>
            <h3>By Namma Metro</h3>
            <p>{area.byMetro}</p>
            <h3>By road</h3>
            <p>{area.byRoad}</p>
            <h3>Address and hours</h3>
            <address><strong>{brandClinic.name}</strong><br />{site.address}</address>
            <p>Doctor consultation hours: {clinic.doctorConsultationHours}. Please call to confirm before visiting.</p>
            <ul className="ms-contact-ways" data-hide-fab>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer"><Icon name="directions" /> Get directions in Google Maps</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a></li>
              <li><a className="ms-link-icon ms-link-quiet" href={waHref(`a consultation (I live in ${area.name})`)} rel="noopener"><Icon name="chat" /> WhatsApp the clinic</a></li>
            </ul>
          </div>
          <ClinicMap />
        </div>
      </section>
      <section className="ms-section ms-tone-sand" aria-labelledby="care-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <h2 id="care-title">Skin, hair and laser care</h2>
            <p>
              People from {area.localities.join(', ')} and nearby consult Dr. Sujay M ({site.qualification}, KMC 63284)
              for medical and aesthetic dermatology. Every treatment starts with an in-person assessment; suitability and
              results vary from person to person.
            </p>
          </header>
          <div className="ms-areas">
            <div>
              <h3>Treatments</h3>
              <ul className="ms-related">
                {area.treatments.map((t) => <li key={t.path}><Link href={t.path}>{t.label}<Icon name="chevron" /></Link></li>)}
              </ul>
            </div>
            <div>
              <h3>Patient guides</h3>
              <ul className="ms-related">
                {area.guides.map((g) => <li key={g.path}><Link href={g.path}>{g.label}<Icon name="chevron" /></Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="ms-section" aria-labelledby="faq-title">
        <div className="ms-container ms-faq-grid">
          <header className="ms-section-head">
            <h2 id="faq-title">Questions from {area.name} patients</h2>
          </header>
          <div>
            <FaqList items={area.faqs.map((f) => ({ q: f.question, a: f.answer, text: f.answer }))} />
            <p className="ms-side-note">
              Also nearby: <Link href="/locations/yelachenahalli/">Yelachenahalli (clinic location)</Link>
              {nearby.map((n) => <span key={n.slug}>, <Link href={`/locations/${n.slug}/`}>{n.name}</Link></span>)}.{' '}
              Page updated <time dateTime={AREAS_LAST_UPDATED}>{longDate(AREAS_LAST_UPDATED)}</time>. Information on this page is
              general and does not replace an in-person consultation.
            </p>
          </div>
        </div>
      </section>
      <BookingBand />
    </div>
  );
}
