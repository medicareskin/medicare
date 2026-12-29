import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClinicMap } from '@/components/ClinicMap';
import { DraftNotice } from '@/components/brand/DraftNotice';
import { ContactStrip } from '@/components/Elements';
import { indexingEnabled, site, mapUrl, waLink } from '@/lib/site';
import { clinic } from '@/lib/clinic-facts';
import { meta, jsonLd, clinicEntity, longDate } from '@/lib/metadata';
import { areas, findArea, publicAreas, AREAS_LAST_UPDATED } from '@/lib/areas';

export const dynamicParams = false;

export function generateStaticParams() {
  return (indexingEnabled() ? publicAreas : areas).map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const a = findArea(area);
  return a ? meta(a.title, a.description, `/locations/${a.slug}/`, !a.confirm?.length) : {};
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const { area: slug } = await params;
  const area = findArea(slug);
  if (!area) notFound();

  const pageUrl = `${site.url}/locations/${area.slug}/`;
  const nearby = (indexingEnabled() ? publicAreas : areas).filter((a) => area.nearby.includes(a.slug));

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
    <section className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': graph }) }}
      />

      <nav aria-label="Breadcrumb" className="micro" style={{ marginBottom: '1.25rem', opacity: 0.8 }}>
        <Link href="/">Home</Link> &gt; <Link href="/locations/yelachenahalli/">Clinic location</Link> &gt;{' '}
        <span>Patients from {area.name}</span>
      </nav>

      {area.confirm?.length ? <DraftNotice reason="the clinic confirms these points" items={area.confirm} /> : null}
      <span className="eyebrow-pill">FOR PATIENTS FROM {area.name.toUpperCase()}</span>
      <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'var(--purple)', margin: '12px 0 16px' }}>
        {area.h1 ?? `Dermatologist near ${area.name}, Bengaluru`}
      </h1>

      <div
        className="card area-quick-answer"
        style={{ padding: '22px 26px', maxWidth: '820px', marginBottom: '36px', borderLeft: '4px solid var(--magenta)' }}
      >
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 6px' }}>
          Quick answer
        </h2>
        <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6 }}>{area.quickAnswer}</p>
      </div>

      <div className="two-cols align-center" style={{ gap: '48px', marginBottom: '48px' }}>
        <div className="embedded-map-card">
          <ClinicMap className="embedded-map-iframe" />
          <div className="map-floating-overlay">
            <div className="map-overlay-info">
              <span className="map-overlay-title">Medicare Skin &amp; Cosmetic Clinic</span>
              <span className="map-overlay-sub">Jyothi Layout, Yelachenahalli, Bengaluru</span>
            </div>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="map-overlay-btn">
              Open in Google Maps ↗
            </a>
          </div>
        </div>

        <div className="card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '1.5rem', marginTop: 0, marginBottom: '14px' }}>How to reach us from {area.name}</h2>
          {area.byMetro && (
            <>
              <h3 style={{ fontSize: '1rem', margin: '0 0 6px' }}>By Namma Metro</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, marginTop: 0 }}>{area.byMetro}</p>
            </>
          )}
          {area.byRoad && (
            <>
              <h3 style={{ fontSize: '1rem', margin: '16px 0 6px' }}>By road</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, marginTop: 0 }}>{area.byRoad}</p>
            </>
          )}
          <address className="not-italic" style={{ fontSize: '0.92rem', lineHeight: 1.6, margin: '16px 0' }}>
            <strong>Medicare Skin &amp; Cosmetic Clinic</strong>
            <br />
            {site.address}
          </address>
          <p style={{ fontSize: '0.92rem', margin: '0 0 20px' }}>
            <strong>Doctor consultation hours:</strong> {clinic.doctorConsultationHours}. Please call to confirm before visiting.
          </p>
          <div className="buttons">
            <a className="btn primary" href={mapUrl} target="_blank" rel="noopener noreferrer">
              Get directions ↗
            </a>
            <Link className="btn outline" href="/book-appointment/">
              Request appointment →
            </Link>
            <a
              className="btn outline"
              href={waLink(`Hello Medicare Skin, I live in ${area.name} and would like to book a consultation with Dr. Sujay M.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="section short">
        <h2>Skin, hair and laser care</h2>
        <p style={{ color: 'var(--muted)', maxWidth: '780px', margin: '8px 0 16px' }}>
          People from {area.localities.length ? `${area.localities.join(', ')} and nearby` : area.name} consult Dr. Sujay M ({site.qualification}, KMC 63284)
          for medical and aesthetic dermatology. Every treatment starts with an in-person assessment; suitability and
          results vary from person to person.
        </p>
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 18px', listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
          {area.treatments.map((t) => (
            <li key={t.path}>
              <Link href={t.path}>{t.label} →</Link>
            </li>
          ))}
        </ul>
        <p style={{ margin: '0 0 8px' }}>
          <strong>Patient guides:</strong>{' '}
          {area.guides.map((g, i) => (
            <span key={g.path}>
              {i > 0 && ' · '}
              <Link href={g.path}>{g.label}</Link>
            </span>
          ))}
        </p>
      </div>

      <div className="section short">
        <h2>Questions from {area.name} patients</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '820px' }}>
          {area.faqs.map((f) => (
            <div key={f.question} className="card" style={{ padding: '20px 24px' }}>
              <h3 style={{ fontSize: '1.05rem', margin: '0 0 8px' }}>{f.question}</h3>
              <p style={{ margin: 0, lineHeight: 1.6 }}>{f.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section short">
        <ContactStrip />
        <p style={{ marginTop: '24px', fontSize: '0.92rem' }}>
          <strong>Also nearby:</strong>{' '}
          <Link href="/locations/yelachenahalli/">Yelachenahalli (clinic location)</Link>
          {nearby.map((n) => (
            <span key={n.slug}>
              {' · '}
              <Link href={`/locations/${n.slug}/`}>{n.name}</Link>
            </span>
          ))}
        </p>
        <p className="micro" style={{ opacity: 0.75, marginTop: '12px' }}>
          Page updated <time dateTime={AREAS_LAST_UPDATED}>{longDate(AREAS_LAST_UPDATED)}</time>. Information on this page is
          general and does not replace an in-person consultation.
        </p>
      </div>
    </section>
  );
}
