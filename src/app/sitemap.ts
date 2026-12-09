import type { MetadataRoute } from 'next';
import { indexingEnabled, site } from '@/lib/site';
import { treatments, categoryToSlug } from '@/lib/treatments';
import { articles } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled()) return [];
  const paths = [
    '/',
    '/about/',
    '/contact/',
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
  const articleUrls = articles
    .filter((a) => a.approved)
    .flatMap((a) => [`/journal/${a.slug}/`, `/blog/${a.slug}/`]);
  const filtered = [...paths, ...treatmentUrls, ...articleUrls];
  return filtered.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date('2026-12-08'),
    changeFrequency: 'monthly' as const,
    priority: p === '/' ? 1.0 : p.startsWith('/treatments/') ? 0.8 : 0.6,
  }));
}
