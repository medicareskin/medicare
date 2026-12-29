import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { RouteContent } from '@/lib/content/routes';
import { breadcrumbs, clinicEntity, jsonLd, meta } from '@/lib/metadata';
import { indexingEnabled, site } from '@/lib/site';
import { AddressAndHours } from './AddressAndHours';
import { ContentSections } from './ContentSections';
import { DraftNotice } from './DraftNotice';
import { BookingBand, FaqList, faqSchema } from './Sections';

export const routeMeta = (r: RouteContent): Metadata =>
  meta(`${r.title} | Medicare Skin Clinic`, r.description, r.path, r.confirm.length === 0);

/** "How to reach us" page for the whole city: by metro, or by road. */
export function RoutePage({ r }: { r: RouteContent }) {
  if (r.confirm.length > 0 && indexingEnabled()) notFound();
  const faqs = r.faqs.map((f) => ({ q: f.question, a: f.answer, text: f.answer }));
  const parent = { name: 'Clinic location', path: '/locations/yelachenahalli/' };
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, parent, { name: r.label, path: r.path }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', ...faqSchema(faqs, `${site.url}${r.path}`) }) }} />
      <div className="ms-container">
        {r.confirm.length > 0 && <DraftNotice reason="the clinic confirms these points" items={r.confirm} />}
        <nav className="ms-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href={parent.path}>{parent.name}</Link></li>
            <li><span aria-current="page">{r.label}</span></li>
          </ol>
        </nav>
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Directions</p>
          <h1>{r.h1}</h1>
          <p className="ms-lead">{r.quickAnswer}</p>
        </header>
        <div className="ms-two-col">
          <article className="ms-prose">
            <ContentSections sections={r.sections} />
            <h2 id="questions">Questions about getting here</h2>
            <FaqList items={faqs} />
          </article>
          <aside><AddressAndHours /></aside>
        </div>
      </div>
      <BookingBand />
    </div>
  );
}
