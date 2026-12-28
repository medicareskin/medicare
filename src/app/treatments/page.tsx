import type {Metadata} from 'next';
import Link from 'next/link';
import {breadcrumbs, jsonLd, meta} from '@/lib/metadata';
import {Crumbs, TreatmentList} from '@/components/brand/Sections';
import {categories, treatments, treatmentPath} from '@/lib/treatments';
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
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Treatments', path: '/treatments/' }])) }} />
      <div className="ms-container">
        <Crumbs current="Treatments" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Treatments</p>
          <h1>Explore treatments and skin concerns</h1>
          <p className="ms-lead">Choose a concern to see how it is treated, the risks and limits, and what to do next.</p>
          <nav className="ms-quick" aria-label="Filter by category">
            <ul className="ms-quick__list">
              <li><Link className="ms-chip" href="/treatments/" scroll={false} aria-current={active ? undefined : 'page'}>All</Link></li>
              {categories.map((c) => (
                <li key={c.name}>
                  <Link className="ms-chip" href={`/treatments/?category=${encodeURIComponent(c.name)}`} scroll={false} aria-current={active === c.name ? 'page' : undefined}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        {categories.map((c) => {
          const items = selected.filter((t) => t.category === c.name);
          return items.length > 0 && (
            <section className="ms-treatment-group" key={c.name} aria-label={c.name}>
              <header>
                <h2>{c.name}</h2>
                <p>{c.caption}</p>
              </header>
              <TreatmentList items={items} />
            </section>
          );
        })}
        <p className="ms-finder__unsure ms-treatment-unsure">
          Not sure which applies? <Link href="/book-appointment/?concern=Not%20sure%2C%20general%20consultation">Book a general consultation</Link>.
        </p>
      </div>
    </div>
  );
}
