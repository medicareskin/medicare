import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {
  treatments,
  getTreatment,
  treatmentsBySlug,
  categoryToSlug,
} from '@/lib/treatments';
import {getClinicalArticle} from '@/lib/clinicalContent';
import {meta, jsonLd, breadcrumbs, longDate} from '@/lib/metadata';
import {CATEGORY_PHOTO} from '@/components/Elements';
import {Icon} from '@/components/brand/Icon';
import {BookingBand, Crumbs, FaqList} from '@/components/brand/Sections';
import {brandClinic, waHref} from '@/lib/brand-clinic';
import {site, indexingEnabled} from '@/lib/site';

/** Concern pre-selected in the booking form: text from concernGroups in lib/brand-clinic.ts. */
const BOOKING_CONCERN: Record<string, string> = {
  'acne-treatment': 'Acne or pimples',
  'acne-scar-treatment': 'Acne scars',
  'laser-acne-scars': 'Acne scars',
  'melasma-treatment': 'Pigmentation, melasma or tan',
  'pigmentation-treatment': 'Pigmentation, melasma or tan',
  'q-switched-laser': 'Pigmentation, melasma or tan',
  'chemical-peels': 'Chemical peel',
  'laser-hair-reduction': 'Unwanted hair (laser)',
  'hair-loss-treatment': 'Hair fall or thinning',
  'prp-gfc': 'Hair fall or thinning',
  'hair-transplant': 'Hair fall or thinning',
  'dandruff-scalp': 'Dandruff or scalp problem',
  eczema: 'Eczema or dermatitis',
  vitiligo: 'Vitiligo (white patches)',
  'skin-allergies': 'Skin allergy or itching',
  'fungal-infections': 'Fungal infection',
  'mole-evaluation': 'Warts, skin tags or moles',
};

export function generateStaticParams() {
  const params: {slug: string; subslug: string}[] = [];
  for (const t of treatments) {
    const catSlug = categoryToSlug(t.category);
    params.push({slug: catSlug, subslug: t.slug});
    if (t.aliases) {
      for (const alias of t.aliases) {
        params.push({slug: catSlug, subslug: alias});
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string; subslug: string}>;
}): Promise<Metadata> {
  const {slug: category, subslug: slug} = await params;
  const t = getTreatment(category, slug);
  if (!t || (!t.available && indexingEnabled())) return {};
  const article = getClinicalArticle(category, t.slug);
  const title = article?.seoTitle || t.metaTitle;
  const description = article?.metaDescription || t.metaDescription;
  return meta(title, description, `/treatments/${category}/${slug}/`, t.available);
}

export default async function CategoryTreatmentPage({
  params,
}: {
  params: Promise<{slug: string; subslug: string}>;
}) {
  const {slug: category, subslug: slug} = await params;
  const t = getTreatment(category, slug);
  if (!t || (!t.available && indexingEnabled())) notFound();

  const article = getClinicalArticle(category, t.slug);

  const parts = [
    {label: 'Home', href: '/'},
    {label: 'Treatments', href: '/treatments/'},
    {label: t.category, href: `/treatments/?category=${encodeURIComponent(t.category)}`},
    {label: t.title, href: `/treatments/${category}/${slug}/`},
  ];

  // Related links show the page's title, and only pages that are published.
  const PAGE_LABELS: Record<string, string> = {'/doctors/dr-sujay-m/': 'Dr. Sujay M', '/contact/': 'Contact and directions'};
  const relatedLinks = (article?.internalLinks ?? []).flatMap((link) => {
    const target = treatmentsBySlug[link.href.replace(/\/$/, '').split('/').pop() ?? ''];
    if (PAGE_LABELS[link.href]) return [{href: link.href, label: PAGE_LABELS[link.href]}];
    return target?.available ? [{href: link.href, label: target.title}] : [];
  });

  const reviewedOn = article?.medicalReviewer?.isoDate || '2026-12-08';
  const structuredItems: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      headline: article?.h1 || t.title,
      description: article?.metaDescription || t.metaDescription,
      url: `${site.url}/treatments/${category}/${slug}/`,
      about: {'@type': 'MedicalCondition', name: t.title},
      reviewedBy: {
        '@type': 'Physician',
        name: 'Dr. Sujay M',
        medicalSpecialty: 'Dermatologist',
        honorificPrefix: 'Dr.',
        description: 'MBBS, DDVL · Consultant Dermatologist at Medicare Skin & Cosmetic Clinic',
      },
      lastReviewed: reviewedOn,
    },
    breadcrumbs(parts.map((x) => ({name: x.label, path: x.href}))),
  ];

  const faqsToUse = article?.faqs && article.faqs.length > 0 ? article.faqs : t.faqs;
  if (faqsToUse.length > 0) {
    structuredItems.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqsToUse.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(structuredItems),
        }}
      />
      <div className="ms">
        <div className="ms-container">
          <Crumbs trail={parts.slice(1, -1)} current={t.title} />
          <header className="ms-page-hero ms-page-hero--split">
            <div>
              <p className="ms-eyebrow">{t.category}</p>
              <h1>{article?.h1 || `${t.title} in Bengaluru`}</h1>
              <p className="ms-lead">{t.summary}</p>
              <div className="ms-hero__actions" data-hide-fab>
                <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
                <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
                <a className="ms-link-icon ms-link-quiet" href={waHref(t.title)} rel="noopener"><Icon name="chat" /> WhatsApp</a>
              </div>
              {!t.available ? (
                <p className="ms-muted"><strong>Preview only.</strong> This page is not published.</p>
              ) : null}
            </div>
            <figure className="ms-page-hero__media ms-treatment-photo">
              <div className="ms-arch">
                <Image src={CATEGORY_PHOTO[t.category]} alt="" fill sizes="(min-width: 900px) 320px, 100vw" />
              </div>
            </figure>
          </header>

          <div className="ms-two-col">
            <article className="ms-prose">
              {article?.quickAnswer && (
                <section className="ms-answer">
                  <p className="ms-eyebrow">In short</p>
                  <h2>{article.quickAnswer.question}</h2>
                  <p>{article.quickAnswer.answer}</p>
                </section>
              )}
              {article && article.sections.length > 3 && (
                <details className="ms-toc">
                  <summary>On this page</summary>
                  <ul>
                    {article.sections.map((sec, idx) => (
                      <li key={idx}><a href={`#section-${idx + 1}`}>{sec.heading}</a></li>
                    ))}
                    <li><a href="#questions">Questions patients ask</a></li>
                  </ul>
                </details>
              )}
            {article ? (
              <>
                {article.sections.map((sec, idx) => (
                  <section key={idx}>
                    <h2 id={`section-${idx + 1}`}>{sec.heading}</h2>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {sec.listItems && sec.listItems.length > 0 && (
                      <ul>
                        {sec.listItems.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
                {article.comparisonTable && (
                  <section>
                    <h2>Options compared</h2>
                    <table className="ms-fees-table">
                      <thead>
                        <tr><th scope="col">Option</th><th scope="col">Selected use</th><th scope="col">Mechanism</th><th scope="col">Key risks</th></tr>
                      </thead>
                      <tbody>
                        {article.comparisonTable.rows.map((row) => (
                          <tr key={row.option}>
                            <th scope="row">{row.option}</th>
                            <td data-label="Selected use">{row.useCase}</td>
                            <td data-label="Mechanism">{row.mechanism}</td>
                            <td data-label="Key risks">{row.risks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                )}
              </>
            ) : (
              <>
                <section>
                  <h2>What should you know?</h2>
                  <p>{t.description}</p>
                </section>
                <section>
                  <h2>Why might this concern occur?</h2>
                  <ul>
                    {t.causes.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>Who may benefit from a consultation?</h2>
                  <ul>
                    {t.suitability.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>How is treatment planned?</h2>
                  <ol>
                    {t.process.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </section>
                <section>
                  <h2>Potential benefits</h2>
                  <ul>
                    {t.benefits.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>Risks, limitations and realistic results</h2>
                  <ul>
                    {t.risks.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p>
                    No improvement, cure or permanent outcome can be guaranteed; suitability is
                    determined after assessment.
                  </p>
                </section>
                <section>
                  <h2>Aftercare</h2>
                  <ul>
                    {t.aftercare.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>What affects the cost?</h2>
                  <p>{t.pricing}</p>
                </section>
              </>
            )}

              {faqsToUse.length > 0 && (
                <section>
                  <h2 id="questions">Questions patients ask</h2>
                  <FaqList items={faqsToUse.map((f) => ({q: f.q, a: f.a, text: f.a}))} />
                </section>
              )}

              <section className="ms-reviewed">
                <p className="ms-eyebrow">Medically reviewed</p>
                <p><strong>Dr. Sujay M, MBBS, DDVL</strong>, Consultant Dermatologist. KMC Reg. No. 63284.</p>
                <p>
                  This clinical information has been prepared and reviewed in accordance with American Academy of
                  Dermatology (AAD) guidance and Indian skin epidemiology. Treatment is customized after in-person
                  examination at our clinic near Yelachenahalli Metro Station, Kanakapura Road, Bengaluru.
                </p>
                <p>Last clinical review: <time dateTime={reviewedOn}>{longDate(reviewedOn)}</time></p>
              </section>

              {article?.references && article.references.length > 0 && (
                <details className="ms-toc">
                  <summary>Clinical references ({article.references.length})</summary>
                  <ul>
                    {article.references.map((r, rIdx) => (
                      <li key={rIdx}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a></li>
                    ))}
                  </ul>
                </details>
              )}
            </article>

            <aside>
              <h2 className="ms-side-title">See a dermatologist</h2>
              <p>Discuss your symptoms, clinical options and risks with {site.doctor}, {site.qualification}.</p>
              <div className="ms-side-cta">
                <a className="ms-btn ms-btn--primary ms-btn--block" href="#book">Book a consultation</a>
                <Link className="ms-btn ms-btn--secondary ms-btn--block" href="/fees/">Fees and sessions</Link>
              </div>
              {relatedLinks.length > 0 && (
                <>
                  <p className="ms-eyebrow">Related care</p>
                  <ul className="ms-related">
                    {relatedLinks.map((link) => (
                      <li key={link.href}><Link href={link.href}>{link.label}<Icon name="chevron" /></Link></li>
                    ))}
                  </ul>
                </>
              )}
              <p className="ms-side-note">
                Near Yelachenahalli Metro (Green Line), for patients from Kanakapura Road, JP Nagar, Jayanagar, Banashankari,
                Padmanabhanagar, Konanakunte Cross, Kumaraswamy Layout, Uttarahalli and Anjanapura.{' '}
                <Link href="/locations/yelachenahalli/">Directions and parking</Link>
              </p>
            </aside>
          </div>
        </div>
        <BookingBand defaultConcern={BOOKING_CONCERN[t.slug]} />
      </div>
    </>
  );
}
