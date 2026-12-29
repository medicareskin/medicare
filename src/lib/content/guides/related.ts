import { articles } from '@/lib/articles';
import { guidePath, liveGuidePosts } from './index';

type LinkItem = { label: string; path: string };

/** Treatment pages that each earlier article belongs with. */
const ARTICLE_TREATMENTS: Record<string, string[]> = {
  'acne-scar-treatment-cost-bangalore': ['acne-scar-treatment', 'microneedling'],
  'acne-scars-versus-dark-marks': ['acne-treatment', 'acne-scar-treatment', 'pigmentation-treatment'],
  'subcision-vs-mnrf-acne-scars': ['acne-scar-treatment', 'microneedling'],
  'laser-hair-reduction-indian-skin': ['laser-hair-reduction'],
  'melasma-sun-protection': ['melasma-treatment', 'pigmentation-treatment'],
  'q-switched-laser-vs-chemical-peels-pigmentation': ['q-switched-laser', 'chemical-peels', 'melasma-treatment'],
  'prp-vs-gfc-hair-loss': ['prp-gfc', 'hair-loss-treatment'],
  'bengaluru-hard-water-hair-fall-solutions': ['hair-loss-treatment', 'dandruff-scalp'],
  'dandruff-vs-scalp-psoriasis': ['dandruff-scalp', 'psoriasis'],
  'winter-dry-skin-barrier-repair-bengaluru': ['eczema', 'skin-allergies'],
  'dark-circles-treatment-bangalore': ['pigmentation-treatment', 'skin-rejuvenation'],
  'hydrodermabrasion-versus-facial': ['hydrafacial'],
  'chemical-peels-vs-salon-bleaching': ['chemical-peels'],
  'pre-bridal-dermatology-timeline-bengaluru': ['skin-rejuvenation', 'hydrafacial'],
  'science-of-glass-skin-radiance': ['skin-rejuvenation'],
};

/** Public guides about the treatment at this path, newest guides first. */
export function guidesForTreatment(path: string): LinkItem[] {
  const slug = path.split('/').filter(Boolean).at(-1)!;
  return [
    ...liveGuidePosts().filter((g) => g.treatmentPaths.includes(path)).map((g) => ({ label: g.label, path: guidePath(g) })),
    ...articles
      .filter((a) => a.approved && ARTICLE_TREATMENTS[a.slug]?.includes(slug))
      .map((a) => ({ label: a.title, path: `/blog/${a.slug}/` })),
  ].slice(0, 5);
}
