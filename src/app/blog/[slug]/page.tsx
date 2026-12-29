import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { articles, articleModified, formatArticleDate } from '@/lib/articles';
import { ContentPage } from '@/components/brand/ContentPage';
import { guideFor, guideIsLive, guidePath, guidePosts } from '@/lib/content/guides';
import { guidePhoto } from '@/lib/content/guides/photos';
import type { GuidePost } from '@/lib/content/guides/types';
import { treatments, treatmentPath } from '@/lib/treatments';
import { meta, jsonLd } from '@/lib/metadata';
import { site, indexingEnabled, waLink } from '@/lib/site';

export function generateStaticParams() {
  return [...articles.filter((a) => a.approved), ...guidePosts.filter((g) => guideIsLive(g) || !indexingEnabled())]
    .map(({ slug }) => ({ slug }));
}

function GuidePage({ g }: { g: GuidePost }) {
  const live = guideIsLive(g);
  if (!live && indexingEnabled()) notFound();
  const url = `${site.url}${guidePath(g)}`;
  return (
    <ContentPage
      path={guidePath(g)} h1={g.h1} label={g.label} eyebrow="Patient guide" description={g.description}
      parent={{ name: 'Patient guides', path: '/blog/' }} answer={g.quickAnswer} keyFacts={g.keyFacts}
      sections={g.sections} faqs={g.faqs} references={g.references} photo={guidePhoto(g.slug)}
      reviewed={live ? g.lastReviewed : null} published={g.datePublished} byline={g.byline}
      aiAssisted={g.aiAssisted} doctorNote={g.doctorNote}
      links={{
        heading: 'Related treatments',
        items: treatments.filter((t) => t.available && g.treatmentPaths.includes(treatmentPath(t))).map((t) => ({ label: t.title, path: treatmentPath(t) })),
      }}
      schema={{
        '@type': 'BlogPosting', headline: g.h1, description: g.description, abstract: g.quickAnswer, url, inLanguage: 'en-IN',
        image: `${site.url}${guidePhoto(g.slug)}`, isPartOf: { '@id': `${site.url}/blog/#blog` },
        publisher: { '@id': `${site.url}/#clinic` },
        // The doctor is the author only of text she wrote; otherwise she is the reviewer.
        author: { '@id': g.byline === 'written' ? `${site.url}/doctors/dr-sujay-m/#doctor` : `${site.url}/#clinic` },
        ...(live ? { datePublished: g.datePublished, dateModified: g.lastReviewed } : {}),
        citation: g.references.map((r) => ({ '@type': 'CreativeWork', name: r.label, url: r.url })),
      }}
    />
  );
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((art) => art.slug === slug);
  const g = guideFor(slug);
  if (g) {
    const base = meta(`${g.title} | Medicare Skin Clinic`, g.description, guidePath(g), guideIsLive(g));
    return { ...base, openGraph: { ...base.openGraph, type: 'article', images: [`${site.url}${guidePhoto(slug)}`] } };
  }
  if (!a) return {};
  const base = meta(`${a.title} | Medicare Skin Clinic`, a.summary, `/blog/${slug}/`, a.approved);
  const image = a.image ? `${site.url}${a.image}` : undefined;
  return {
    ...base,
    authors: [{ name: a.author, url: `${site.url}/doctors/dr-sujay-m/` }],
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: a.published,
      modifiedTime: articleModified(a),
      section: a.category,
      ...(image ? { images: [{ url: image, alt: a.imageAlt || a.title }] } : {}),
    },
  };
}

export default async function BlogPostDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guideFor(slug);
  if (guide) return <GuidePage g={guide} />;
  const article = articles.find((a) => a.slug === slug);

  if (!article || (!article.approved && indexingEnabled())) {
    notFound();
  }

  const pageUrl = `${site.url}/blog/${slug}/`;
  const modified = articleModified(article);
  const doctorId = `${site.url}/doctors/dr-sujay-m/#doctor`;

  const structuredGraph: Record<string, unknown>[] = [
    {
      '@type': 'MedicalWebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: article.title,
      inLanguage: 'en-IN',
      lastReviewed: article.reviewed,
      reviewedBy: { '@id': doctorId },
      isPartOf: { '@id': `${site.url}/blog/#blog` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      mainEntity: { '@id': `${pageUrl}#article` },
      ...(article.quickAnswer
        ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.article-quick-answer'] } }
        : {})
    },
    {
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      headline: article.title,
      description: article.summary,
      ...(article.quickAnswer ? { abstract: article.quickAnswer } : {}),
      url: pageUrl,
      datePublished: article.published,
      dateModified: modified,
      inLanguage: 'en-IN',
      articleSection: article.category,
      ...(article.image
        ? { image: { '@type': 'ImageObject', url: `${site.url}${article.image}`, caption: article.imageAlt || article.title } }
        : {}),
      author: {
        '@type': 'Person',
        '@id': doctorId,
        name: article.author || 'Dr. Sujay M',
        url: `${site.url}/doctors/dr-sujay-m/`,
        jobTitle: 'Consultant Dermatologist',
        worksFor: { '@id': `${site.url}/#clinic` }
      },
      publisher: {
        '@type': 'MedicalClinic',
        '@id': `${site.url}/#clinic`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/images/imageye___-_imgi_1_cropped-Medicare-Logo.webp`
      },
      ...(article.references && article.references.length > 0
        ? {
            citation: article.references.map((r) =>
              r.url ? { '@type': 'CreativeWork', name: r.title, url: r.url } : { '@type': 'CreativeWork', name: r.title }
            )
          }
        : {})
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${site.url}/blog/${slug}/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${site.url}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `${site.url}/blog/`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: `${site.url}/blog/${slug}/`
        }
      ]
    }
  ];

  if (article.faqs && article.faqs.length > 0) {
    structuredGraph.push({
      '@type': 'FAQPage',
      '@id': `${site.url}/blog/${slug}/#faq`,
      mainEntity: article.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': structuredGraph }) }}
      />

      <article className="blog-article-detail" style={{ background: '#FAF7FA', minHeight: '100vh', padding: '40px 0 80px' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '0.84rem', color: '#6F647E' }}>
            <Link href="/" style={{ color: '#942876', textDecoration: 'none' }}>Home</Link>
            <span style={{ margin: '0 8px' }}>/</span>
            <Link href="/blog/" style={{ color: '#942876', textDecoration: 'none' }}>Blog</Link>
            <span style={{ margin: '0 8px' }}>/</span>
            <span>{article.category}</span>
          </nav>

          {/* Article Header */}
          <header style={{ marginBottom: '32px' }}>
            <span
              style={{
                display: 'inline-block',
                background: 'rgba(148, 40, 118, 0.08)',
                color: '#942876',
                border: '1px solid rgba(148, 40, 118, 0.2)',
                borderRadius: '999px',
                padding: '5px 14px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginBottom: '14px'
              }}
            >
              {article.category}
            </span>

            <h1
              style={{
                fontFamily: 'var(--font-serif), Georgia, serif',
                fontSize: 'clamp(2.2rem, 3.6vw, 3rem)',
                color: '#2B1B4D',
                lineHeight: 1.2,
                margin: '0 0 16px',
                letterSpacing: '-0.02em'
              }}
            >
              {article.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontSize: '0.86rem', color: '#6B5E78', marginBottom: '24px' }}>
              <span>Authored by <strong>{article.author}</strong></span>
              <span>•</span>
              <span>Published <time dateTime={article.published}>{formatArticleDate(article.published)}</time></span>
              <span>•</span>
              {modified !== article.published && (
                <>
                  <span>Updated <time dateTime={modified}>{formatArticleDate(modified)}</time></span>
                  <span>•</span>
                </>
              )}
              <span>Medically reviewed <time dateTime={article.reviewed}>{formatArticleDate(article.reviewed)}</time></span>
              <span>•</span>
              <span>{article.readingTime}</span>
            </div>

            {/* Featured Hero Image */}
            {article.image && (
              <div style={{ width: '100%', height: '380px', borderRadius: '24px', overflow: 'hidden', marginBottom: '28px', background: '#F0E6ED', boxShadow: '0 12px 32px rgba(43, 27, 77, 0.08)' }}>
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="eager"
                />
              </div>
            )}
          </header>

          {/* Quick Answer: the direct answer, first on the page, for readers and answer engines */}
          {article.quickAnswer && (
            <section
              aria-labelledby="quick-answer-heading"
              className="article-quick-answer"
              style={{
                background: '#FFFFFF',
                border: '1px solid #EADEE7',
                borderLeft: '4px solid #2B1B4D',
                borderRadius: '16px',
                padding: '22px 26px',
                marginBottom: '20px',
                boxShadow: '0 4px 16px rgba(43, 27, 77, 0.04)'
              }}
            >
              <h2
                id="quick-answer-heading"
                style={{ fontSize: '0.85rem', color: '#2B1B4D', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 6px', fontWeight: 750 }}
              >
                Quick answer
              </h2>
              <p style={{ margin: 0, fontSize: '1.05rem', color: '#3A2B4C', lineHeight: 1.6 }}>{article.quickAnswer}</p>
            </section>
          )}

          {/* Summary Callout */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #EADEE7',
              borderLeft: '4px solid #942876',
              borderRadius: '16px',
              padding: '22px 26px',
              marginBottom: '36px',
              boxShadow: '0 4px 16px rgba(43, 27, 77, 0.04)'
            }}
          >
            <strong style={{ display: 'block', fontSize: '0.85rem', color: '#942876', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
              Clinical Overview
            </strong>
            <p style={{ margin: 0, fontSize: '1.05rem', color: '#3A2B4C', lineHeight: 1.6 }}>
              {article.summary}
            </p>
          </div>

          {/* Key Takeaways */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div
              style={{
                background: '#FAF3F8',
                borderRadius: '20px',
                padding: '26px 28px',
                border: '1px solid #E8D6E4',
                marginBottom: '40px'
              }}
            >
              <h2 style={{ fontSize: '1.15rem', color: '#2B1B4D', margin: '0 0 14px', fontWeight: 750 }}>
                Key Takeaways
              </h2>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.98rem', color: '#4A3B58', lineHeight: 1.65 }}>
                {article.keyTakeaways.map((takeaway, i) => (
                  <li key={i} style={{ marginBottom: '8px' }}>{takeaway}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Article Sections */}
          <div className="article-body-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '48px' }}>
            {article.sections.map((section, idx) => (
              <section key={idx} style={{ background: '#FFFFFF', padding: '32px 30px', borderRadius: '20px', border: '1px solid #ECE3EA', boxShadow: '0 4px 16px rgba(43, 27, 77, 0.03)' }}>
                <h2 style={{ fontFamily: 'var(--font-serif), Georgia, serif', fontSize: '1.5rem', color: '#2B1B4D', margin: '0 0 14px', lineHeight: 1.3 }}>
                  {section.title}
                </h2>
                <div style={{ fontSize: '1.02rem', color: '#423352', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                  {section.body}
                </div>
              </section>
            ))}
          </div>

          {/* Clinical FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <div style={{ marginBottom: '48px' }}>
              <h2 style={{ fontFamily: 'var(--font-serif), Georgia, serif', fontSize: '1.6rem', color: '#2B1B4D', margin: '0 0 20px' }}>
                Frequently Asked Clinical Questions
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {article.faqs.map((faq, i) => (
                  <div key={i} style={{ background: '#FFFFFF', padding: '22px 24px', borderRadius: '16px', border: '1px solid #ECE3EA' }}>
                    <h3 style={{ fontSize: '1.05rem', color: '#2B1B4D', margin: '0 0 8px', fontWeight: 700 }}>
                      {faq.question}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.96rem', color: '#554664', lineHeight: 1.6 }}>
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* References */}
          {article.references && article.references.length > 0 && (
            <div style={{ padding: '20px 24px', background: '#F5EEF3', borderRadius: '14px', marginBottom: '48px', fontSize: '0.84rem', color: '#685974' }}>
              <strong style={{ display: 'block', color: '#3A2B48', marginBottom: '8px' }}>
                Scientific &amp; Medical References:
              </strong>
              <ul style={{ margin: 0, paddingLeft: '18px', lineHeight: 1.55 }}>
                {article.references.map((ref, idx) => (
                  <li key={idx}>
                    {ref.url ? (
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                        {ref.title}
                      </a>
                    ) : (
                      ref.title
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Consulting Doctor Bio Card */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8DFE6',
              borderRadius: '24px',
              padding: '32px 28px',
              display: 'flex',
              gap: '24px',
              alignItems: 'center',
              flexWrap: 'wrap',
              boxShadow: '0 8px 24px rgba(43, 27, 77, 0.05)'
            }}
          >
            <div style={{ width: '84px', height: '84px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid #942876' }}>
              <img
                src="/images/dr_sujaya.jpeg"
                alt="Dr. Sujay M"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ flex: 1, minWidth: '260px' }}>
              <span style={{ fontSize: '0.8125rem', color: '#942876', fontWeight: 750, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                REVIEWED BY CONSULTING DERMATOLOGIST
              </span>
              <h3 style={{ fontSize: '1.25rem', color: '#2B1B4D', margin: '4px 0 6px', fontWeight: 750 }}>
                Dr. Sujay M (MBBS, DDVL)
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#5C5268', lineHeight: 1.5 }}>
                Consultant Dermatologist with over 18 years of clinical experience in South Bengaluru. Bangalore Medical College postgraduate (2005), Karnataka Medical Council registered.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link className="ms-btn ms-btn--primary"
                  href="/book-appointment/"
                >
                  Book Doctor Consultation →
                </Link>
                <a className="ms-btn ms-btn--whatsapp"
                  href={waLink(`Hello Medicare Skin Clinic, I would like to consult with Dr. Sujay M after reading the article on ${article.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

