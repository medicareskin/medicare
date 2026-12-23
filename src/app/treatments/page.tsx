import type {Metadata} from 'next';
import Link from 'next/link';
import {breadcrumbs, jsonLd, meta} from '@/lib/metadata';
import {categories, treatments, categoryToSlug, treatmentPath} from '@/lib/treatments';
import {indexingEnabled, site} from '@/lib/site';

export const metadata: Metadata = meta(
  'Skin, Hair & Laser Treatments in Bengaluru | Medicare Skin',
  'Browse dermatologist-led treatment information for skin, hair, laser, aesthetic and medical skin concerns at Medicare Skin Bengaluru.',
  '/treatments/'
);

export default async function Treatments({
  searchParams,
}: {
  searchParams: Promise<{category?: string}>;
}) {
  const {category} = await searchParams;
  const active = categories.some((c) => c.name === category) ? category : '';
  const selected = treatments.filter(
    (t) => (!indexingEnabled() || t.available) && (!active || t.category === active)
  );

  const listed = treatments.filter((t) => t.available);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${site.url}/treatments/#webpage`,
    url: `${site.url}/treatments/`,
    name: 'Skin, hair and laser treatments',
    about: { '@id': `${site.url}/#clinic` },
    inLanguage: 'en-IN',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: listed.length,
      itemListElement: listed.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: `${site.url}${treatmentPath(t)}` })),
    },
  };

  return (
    <section className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Treatments', path: '/treatments/' }])) }} />
      <p className="eyebrow">CLINICAL SERVICES</p>
      <h1>Explore Treatments & Skin Concerns</h1>
      <p className="hero-lede">
        Choose a concern to understand indications, precautions, limitations and appropriate next
        steps. Not every listed procedure is confirmed as available.
      </p>
      <div className="filters">
        <Link className={!active ? 'active' : ''} href="/treatments/">
          All categories
        </Link>
        {categories.map((c) => (
          <Link
            key={c.name}
            className={active === c.name ? 'active' : ''}
            href={`/treatments/?category=${encodeURIComponent(c.name)}`}
          >
            {c.name}
          </Link>
        ))}
      </div>
      <div className="cards three">
        {selected.map((t) => {
          const path = treatmentPath(t);
          return (
            <article className="card" key={t.slug}>
              <span className="eyebrow">{t.category}</span>
              <h2 className="card-title">
                <Link href={path}>{t.title}</Link>
              </h2>
              <p>{t.summary}</p>
              {!t.available && <p className="micro">Procedure availability requires verification.</p>}
              <Link className="card-link" href={path}>
                Read patient guidance →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
