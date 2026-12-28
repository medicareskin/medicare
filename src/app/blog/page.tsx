import type { Metadata } from 'next';
import Link from 'next/link';
import { articles, articleModified } from '@/lib/articles';
import { PostCards } from '@/components/brand/PostCards';
import { BookingBand, Crumbs } from '@/components/brand/Sections';
import { meta, jsonLd } from '@/lib/metadata';
import { site } from '@/lib/site';

export const metadata: Metadata = meta(
  'Skin Care, Beauty & Dermatology Blog | Medicare Skin Bengaluru',
  'Evidence-based skin care, glass skin radiance, bridal beauty countdowns, laser toning, chemical peels, and hair restoration guides by Dr. Sujay M (MBBS, DDVL).',
  '/blog/'
);

export default async function BlogDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const blogList = articles
    .filter((a) => a.approved)
    .sort((a, b) => articleModified(b).localeCompare(articleModified(a)) || b.published.localeCompare(a.published));

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${site.url}/blog/#blog`,
    name: 'Medicare Skin & Cosmetic Clinic Blog',
    description: 'Evidence-based beauty, glass skin radiance, acne scar remodeling, and dermatological guides by Dr. Sujay M (MBBS, DDVL).',
    url: `${site.url}/blog/`,
    publisher: {
      '@type': 'MedicalClinic',
      name: site.name,
      url: site.url,
      telephone: site.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '30/3, 2nd Main, 2nd Cross, Jyothi Layout, near Yelachenahalli Metro Station, Kanakapura Main Road',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560078',
        addressCountry: 'IN'
      }
    },
    blogPost: blogList.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.summary,
      url: `${site.url}/blog/${post.slug}/`,
      datePublished: post.published,
      dateModified: articleModified(post),
      ...(post.image ? { image: `${site.url}${post.image}` } : {}),
      author: {
        '@type': 'Person',
        name: post.author || 'Dr. Sujay M',
        jobTitle: 'Consultant Dermatologist'
      }
    }))
  };

  const topics = Array.from(new Set(blogList.map((b) => b.category)));
  const { topic } = await searchParams;
  const active = topics.find((t) => t === topic);
  const shown = active ? blogList.filter((b) => b.category === active) : blogList;

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema) }} />
      <div className="ms-container">
        <Crumbs current="Blog" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Blog</p>
          <h1>Skin care, beauty and dermatology blog</h1>
          <p className="ms-lead">
            Guides to skin, hair, laser and pre-bridal care, written by Dr. Sujay M (MBBS, DDVL) for patients in South Bengaluru.
          </p>
          <nav className="ms-quick" aria-label="Filter by topic">
            <ul className="ms-quick__list ms-quick__list--scroll">
              <li><Link className="ms-chip" href="/blog/" scroll={false} aria-current={active ? undefined : 'page'}>All</Link></li>
              {topics.map((t) => (
                <li key={t}>
                  <Link className="ms-chip" href={`/blog/?topic=${encodeURIComponent(t)}`} scroll={false} aria-current={active === t ? 'page' : undefined}>{t}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <section className="ms-section ms-section--flush-top" aria-label={active ?? 'All articles'}>
          <PostCards posts={shown} />
        </section>
      </div>
      <BookingBand />
    </div>
  );
}
