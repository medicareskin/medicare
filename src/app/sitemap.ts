import type { MetadataRoute } from 'next';
import { indexingEnabled, site } from '@/lib/site';
import { treatments, categoryToSlug } from '@/lib/treatments';
import { articles, articleModified } from '@/lib/articles';
import { guidePath, liveGuidePosts } from '@/lib/content/guides';
import { draftTreatments, isPublished } from '@/lib/content/treatments';
import { locationsHub, publicRoutes } from '@/lib/content/routes';
import { kn } from '@/lib/content/kn';
import { publicAreas, AREAS_LAST_UPDATED } from '@/lib/areas';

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
    '/blog/',
    '/book-appointment/',
    '/patient-information/',
    '/medical-disclaimer/',
    '/blog/laser-vs-hydrafacial/',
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
  const articleLastModified = new Map([
    ...approvedArticles.map((a) => [`/blog/${a.slug}/`, articleModified(a)] as const),
    ...liveGuidePosts().map((g) => [guidePath(g), g.lastReviewed ?? SITE_LAST_MODIFIED] as const),
  ]);
  const newestArticle = [...articleLastModified.values()].sort().at(-1) ?? SITE_LAST_MODIFIED;
  const areaUrls = publicAreas.map((a) => `/locations/${a.slug}/`);
  const lastModifiedFor = (p: string) =>
    (p === '/' ? '2026-12-29' : undefined) ??
    draftTreatments.find((t) => t.path === p)?.lastReviewed ??
    publicRoutes.find((r) => r.path === p)?.lastReviewed ??
    (areaUrls.includes(p) ? AREAS_LAST_UPDATED : undefined) ??
    articleLastModified.get(p) ?? (p === '/blog/' || p === '/journal/' ? newestArticle : SITE_LAST_MODIFIED);

  if (kn.live) paths.push('/kn/');
  if (locationsHub.live) paths.push(locationsHub.path);
  paths.push(...publicRoutes.map((r) => r.path));
  const newTreatmentUrls = draftTreatments.filter(isPublished).map((t) => t.path);

  return [...paths, ...areaUrls, ...treatmentUrls, ...newTreatmentUrls, ...articleLastModified.keys()].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(lastModifiedFor(p)),
    changeFrequency: 'monthly' as const,
    priority: p === '/' ? 1.0 : p.startsWith('/treatments/') ? 0.8 : 0.6,
  }));
}
