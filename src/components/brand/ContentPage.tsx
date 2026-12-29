import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import { breadcrumbs, jsonLd, longDate } from '@/lib/metadata';
import { site } from '@/lib/site';
import type { Faq, GuideSection } from '@/lib/content/guides/types';
import { anchor, ContentSections } from './ContentSections';
import { NearbyAreas } from './NearbyAreas';
import { DraftNotice } from './DraftNotice';
import { Icon, WhatsAppIcon } from './Icon';
import { BookingBand, ConsultationFee, FaqList, faqSchema } from './Sections';

type Props = {
  path: string;
  h1: string;
  label: string;
  eyebrow: string;
  description: string;
  parent: { name: string; path: string };
  answer: string;
  keyFacts?: [string, string][];
  sections: GuideSection[];
  faqs: Faq[];
  references: { label: string; url: string }[];
  links: { heading: string; items: { label: string; path: string }[] };
  photo?: string;
  /** null until the doctor has approved the page: no review claim is made. */
  reviewed: string | null;
  published?: string | null;
  byline?: 'reviewed' | 'written';
  aiAssisted: boolean;
  doctorNote?: string | null;
  schema: Record<string, unknown>;
  children?: ReactNode;
};

/** Shared layout of the patient guides and the treatment pages in lib/content. */
export function ContentPage(p: Props) {
  const url = `${site.url}${p.path}`;
  const d = brandClinic.doctor;
  const doctorRef = { '@id': `${site.url}/doctors/dr-sujay-m/#doctor` };
  const faqs = p.faqs.map((f) => ({ q: f.question, a: f.answer, text: f.answer }));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage', '@id': `${url}#webpage`, url, name: p.h1, description: p.description, inLanguage: 'en-IN',
        about: { '@id': `${site.url}/#clinic` }, mainEntity: { '@id': `${url}#main` },
        ...(p.reviewed ? { lastReviewed: p.reviewed, reviewedBy: doctorRef } : {}),
      },
      { ...p.schema, '@id': `${url}#main` },
      faqSchema(faqs, url),
    ],
  };
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, p.parent, { name: p.label, path: p.path }])) }} />
      <div className="ms-container">
        {!p.reviewed && <DraftNotice reason={`${d.name} has read and approved it`} />}
        <nav className="ms-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href={p.parent.path}>{p.parent.name}</Link></li>
            <li><span aria-current="page">{p.label}</span></li>
          </ol>
        </nav>
        <header className={`ms-page-hero${p.photo ? ' ms-page-hero--split' : ''}`}>
          <div>
            <p className="ms-eyebrow">{p.eyebrow}</p>
            <h1>{p.h1}</h1>
            <p className="ms-lead ms-quick-answer">{p.answer}</p>
            {p.reviewed && (
              <p className="ms-glance__note">
                {p.byline === 'written' ? 'By' : 'Medically reviewed by'} <Link href="/doctors/dr-sujay-m/">{d.name}, {d.qualifications}</Link>,{' '}
                <time dateTime={p.reviewed}>{longDate(p.reviewed)}</time>
              </p>
            )}
          </div>
          {p.photo && (
            <figure className="ms-page-hero__media"><div className="ms-arch"><Image src={p.photo} alt="" fill priority sizes="340px" /></div></figure>
          )}
        </header>

        <div className="ms-two-col">
          <article className="ms-prose">
            {p.keyFacts?.length ? (
              <dl className="ms-glance" aria-label="Key facts">
                {p.keyFacts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            ) : null}
            {p.doctorNote && <blockquote className="ms-reviewed"><p className="ms-eyebrow">From {d.name}</p><p>{p.doctorNote}</p></blockquote>}
            <ContentSections sections={p.sections} />
            {p.children}
            <h2 id="questions">Questions patients ask</h2>
            <FaqList items={faqs} />
            <NearbyAreas />
            {p.references.length > 0 && (
              <section aria-labelledby="references">
                <h2 id="references">References</h2>
                <ul>{p.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></li>)}</ul>
              </section>
            )}
            {p.reviewed && (
              <div className="ms-reviewed">
                <p className="ms-eyebrow">Medical review</p>
                <p>
                  {p.byline === 'written' ? 'Written' : 'Medically reviewed'} by {d.name}, {d.qualifications}, Consultant Dermatologist.
                  {d.kmc ? ` Karnataka Medical Council Reg. No. ${d.kmc}.` : ''} Last reviewed {longDate(p.reviewed)}.
                  {p.aiAssisted ? ' Drafted with AI assistance, then reviewed and approved by the doctor.' : ''}
                </p>
              </div>
            )}
            <p className="ms-glance__note">
              General information for patients, not a diagnosis or a prescription. See a doctor about your own condition.{' '}
              <Link href="/medical-disclaimer/">Medical disclaimer</Link>
            </p>
          </article>
          <aside>
            <nav aria-label="On this page">
              <p className="ms-eyebrow">On this page</p>
              <ul className="ms-toc">
                {p.sections.map((s) => <li key={s.heading}><a href={`#${anchor(s.heading)}`}>{s.heading}</a></li>)}
                <li><a href="#questions">Questions patients ask</a></li>
              </ul>
            </nav>
            <div className="ms-side-cta" data-hide-fab>
              <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
              <a className="ms-btn ms-btn--whatsapp" href={waHref(p.label)} rel="noopener"><WhatsAppIcon /> Ask on WhatsApp</a>
              <p className="ms-glance__note"><ConsultationFee /> <Link href="/fees/">Fees and sessions</Link></p>
            </div>
            {p.links.items.length > 0 && (
              <>
                <p className="ms-eyebrow">{p.links.heading}</p>
                <ul className="ms-related">
                  {p.links.items.map((l) => <li key={l.path}><Link href={l.path}>{l.label}<Icon name="arrow" /></Link></li>)}
                </ul>
              </>
            )}
          </aside>
        </div>
      </div>
      <BookingBand />
    </div>
  );
}
