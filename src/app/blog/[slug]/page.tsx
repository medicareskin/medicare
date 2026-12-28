import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PostCards } from '@/components/brand/PostCards';
import { BookingBand, Crumbs, FaqList } from '@/components/brand/Sections';
import { waHref } from '@/lib/brand-clinic';
import { articles, articleModified, formatArticleDate } from '@/lib/articles';
import { meta, jsonLd } from '@/lib/metadata';
import { site, indexingEnabled } from '@/lib/site';

export function generateStaticParams() {
  return articles.filter((a) => a.approved).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((art) => art.slug === slug);
  if (!a) return {};
  const base = meta(a.title, a.summary, `/blog/${slug}/`, a.approved);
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

  const others = articles.filter((a) => a.approved && a.slug !== slug);
  const more = [...others.filter((a) => a.category === article.category), ...others.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <div className="ms">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': structuredGraph }) }}
      />
      <div className="ms-container">
        <Crumbs trail={[{ label: 'Blog', href: '/blog/' }]} current={article.category} />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">{article.category}</p>
          <h1 className="ms-post-title">{article.title}</h1>
          <p className="ms-lead">{article.summary}</p>
          <ul className="ms-byline">
            <li>By <Link href="/doctors/dr-sujay-m/">{article.author}</Link></li>
            <li>Published <time dateTime={article.published}>{formatArticleDate(article.published)}</time></li>
            {modified !== article.published && (
              <li>Updated <time dateTime={modified}>{formatArticleDate(modified)}</time></li>
            )}
            <li>Medically reviewed <time dateTime={article.reviewed}>{formatArticleDate(article.reviewed)}</time></li>
            <li>{article.readingTime}</li>
          </ul>
        </header>

        <div className="ms-two-col">
          <article className="ms-prose">
            {article.image && (
              <figure className="ms-post-photo">
                <Image src={article.image} alt={article.imageAlt || article.title} fill preload sizes="(min-width: 1040px) 680px, 100vw" />
              </figure>
            )}
            {article.quickAnswer && (
              <section className="ms-answer article-quick-answer" aria-labelledby="quick-answer-heading">
                <h2 className="ms-eyebrow" id="quick-answer-heading">Quick answer</h2>
                <p>{article.quickAnswer}</p>
              </section>
            )}
            {article.keyTakeaways.length > 0 && (
              <section>
                <h2>Key takeaways</h2>
                <ul>{article.keyTakeaways.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}
            {article.sections.map((section, idx) => (
              <section key={section.title}>
                <h2 id={`section-${idx + 1}`}>{section.title}</h2>
                <p className="ms-pre-line">{section.body}</p>
              </section>
            ))}
            {article.faqs && article.faqs.length > 0 && (
              <section>
                <h2 id="questions">Questions patients ask</h2>
                <FaqList items={article.faqs.map((f) => ({ q: f.question, a: f.answer, text: f.answer }))} />
              </section>
            )}
            <section className="ms-reviewed">
              <p className="ms-eyebrow">Reviewed by a dermatologist</p>
              <p><strong><Link href="/doctors/dr-sujay-m/">Dr. Sujay M, MBBS, DDVL</Link></strong></p>
              <p>Consultant Dermatologist. Bangalore Medical College postgraduate (2005), Karnataka Medical Council registered.</p>
            </section>
            {article.references && article.references.length > 0 && (
              <details className="ms-toc">
                <summary>Medical references ({article.references.length})</summary>
                <ul>
                  {article.references.map((ref) => (
                    <li key={ref.title}>
                      {ref.url ? <a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.title}</a> : ref.title}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </article>

          <aside>
            <nav className="ms-side-toc" aria-labelledby="toc-title">
              <p className="ms-eyebrow" id="toc-title">On this page</p>
              <ul>
                {article.sections.map((section, idx) => (
                  <li key={section.title}><a href={`#section-${idx + 1}`}>{section.title}</a></li>
                ))}
                {article.faqs && article.faqs.length > 0 && <li><a href="#questions">Questions patients ask</a></li>}
              </ul>
            </nav>
            <h2 className="ms-side-title">See a dermatologist</h2>
            <p>An article cannot replace an examination. Dr. Sujay can look at your skin and plan what suits you.</p>
            <div className="ms-side-cta">
              <a className="ms-btn ms-btn--primary ms-btn--block" href="#book">Book a consultation</a>
              <a className="ms-btn ms-btn--secondary ms-btn--block" href={waHref(article.title)} rel="noopener">Ask on WhatsApp</a>
            </div>
          </aside>
        </div>
      </div>

      {more.length > 0 && (
        <section className="ms-section ms-tone-sand" aria-labelledby="more-title">
          <div className="ms-container">
            <header className="ms-section-head"><h2 id="more-title">More to read</h2></header>
            <PostCards posts={more} />
          </div>
        </section>
      )}
      <BookingBand />
    </div>
  );
}
