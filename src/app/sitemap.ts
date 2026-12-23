import type { MetadataRoute } from 'next';
import { indexingEnabled, site } from '@/lib/site';
import { treatments, categoryToSlug } from '@/lib/treatments';
import { articles, articleModified } from '@/lib/articles';
import { areas, AREAS_LAST_UPDATED } from '@/lib/areas';

/** Last content change on non-blog pages. Move it only when those pages actually change. */
const SITE_LAST_MODIFIED = '2026-12-23';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled()) return [];
  const paths = [
    '/',
    '/about/',
    '/contact/',
    '/fees/',
    '/concerns/',
    '/treatments/',
    '/treatments/aesthetic-dermatology/',
    '/treatments/clinical-dermatology/',
    '/treatments/cosmetic-procedures/',
    '/treatments/hair/',
    '/doctors/dr-sujay-m/',
    '/locations/yelachenahalli/',
    '/journal/',
    '/blog/',
    '/book-appointment/',
    '/patient-information/',
    '/medical-disclaimer/',
    '/treatment-cost-guide/',
    '/laser-vs-hydrafacial/',
    '/editorial-policy/',
    '/cancellation-policy/',
    '/faqs/',
    '/terms/',
    '/privacy-policy/',
  ];
  const treatmentUrls = treatments
    .filter((t) => t.available)
    .map((t) => `/treatments/${categoryToSlug(t.category)}/${t.slug}/`);
  const approvedArticles = articles.filter((a) => a.approved);
  // /journal/<slug>/ repeats /blog/<slug>/ and names it as canonical, so only the blog URL is listed.
  const articleLastModified = new Map(approvedArticles.map((a) => [`/blog/${a.slug}/`, articleModified(a)]));
  const newestArticle = [...articleLastModified.values()].sort().at(-1) ?? SITE_LAST_MODIFIED;
  const areaUrls = areas.map((a) => `/locations/${a.slug}/`);
  const lastModifiedFor = (p: string) =>
    (areaUrls.includes(p) ? AREAS_LAST_UPDATED : undefined) ??
    articleLastModified.get(p) ?? (p === '/blog/' || p === '/journal/' ? newestArticle : SITE_LAST_MODIFIED);

  return [...paths, ...areaUrls, ...treatmentUrls, ...articleLastModified.keys()].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(lastModifiedFor(p)),
    changeFrequency: 'monthly' as const,
    priority: p === '/' ? 1.0 : p.startsWith('/treatments/') ? 0.8 : 0.6,
  }));
}
