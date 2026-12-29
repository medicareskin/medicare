/**
 * One row per public URL.
 *
 * Read by: app/sitemap.ts, SiteFooterLinks, RelatedGuides and the JSON-LD
 * builders. Adding a page here is what puts it in the sitemap and the footer.
 *
 * lastModified rule: the starting values copy the dates in the live sitemap
 * on 29 Dec 2026. From now on, change a date ONLY when that page's content
 * changes. A sitemap where every URL shares the build date teaches Google to
 * ignore lastmod.
 *
 * live: false keeps a page out of the sitemap, footer and related links until
 * its content has been confirmed by the clinic.
 *
 * The new guides in lib/content/guides/ are added at the bottom of this
 * file from their own data, so a guide is described in one place only.
 */

import { DRAFTED_ON, guideIsLive, guidePath, guidePosts } from './guides';

export type Section = 'core' | 'hub' | 'treatment' | 'area' | 'guide' | 'policy';

export type Topic =
  | 'acne'
  | 'scars'
  | 'pigmentation'
  | 'peels'
  | 'q-switched'
  | 'laser-hair'
  | 'hair'
  | 'scalp'
  | 'hydrafacial'
  | 'rejuvenation'
  | 'tightening'
  | 'bridal'
  | 'dry-skin'
  | 'eczema'
  | 'psoriasis'
  | 'dark-circles'
  | 'rosacea'
  | 'vitiligo'
  | 'allergy'
  | 'fungal'
  | 'moles';

export interface Entry {
  path: string;
  /** Short, plain link text. Not the page <title>. */
  label: string;
  section: Section;
  /** ISO date, YYYY-MM-DD */
  lastModified: string;
  /** Treatment pages only: a thing the clinic does, or a condition it manages. */
  kind?: 'procedure' | 'condition';
  topics?: Topic[];
  live?: boolean;
}

const D_SITE = '2026-12-23';
const D_BLOG = '2026-12-16';

const baseEntries: Entry[] = [
  // ── Core ────────────────────────────────────────────────────────────────
  { path: '/', label: 'Home', section: 'core', lastModified: D_SITE },
  { path: '/about/', label: 'About the clinic', section: 'core', lastModified: D_SITE },
  { path: '/contact/', label: 'Directions and hours', section: 'core', lastModified: D_SITE },
  { path: '/fees/', label: 'Fees and sessions', section: 'core', lastModified: D_SITE },
  { path: '/faqs/', label: 'Questions', section: 'core', lastModified: D_SITE },
  { path: '/concerns/', label: 'Skin and hair concerns', section: 'core', lastModified: D_SITE },
  { path: '/book-appointment/', label: 'Book a consultation', section: 'core', lastModified: D_SITE },
  { path: '/patient-information/', label: 'Patient information', section: 'core', lastModified: D_SITE },
  { path: '/doctors/dr-sujay-m/', label: 'Dr. Sujay M', section: 'core', lastModified: D_SITE },
  { path: '/blog/', label: 'All patient guides', section: 'core', lastModified: D_BLOG },

  // ── Treatment hubs ──────────────────────────────────────────────────────
  { path: '/treatments/', label: 'All treatments', section: 'hub', lastModified: D_SITE },
  { path: '/treatments/aesthetic-dermatology/', label: 'Aesthetic dermatology', section: 'hub', lastModified: D_SITE },
  { path: '/treatments/clinical-dermatology/', label: 'Clinical dermatology', section: 'hub', lastModified: D_SITE },
  { path: '/treatments/cosmetic-procedures/', label: 'Cosmetic procedures', section: 'hub', lastModified: D_SITE },
  { path: '/treatments/hair/', label: 'Hair treatments', section: 'hub', lastModified: D_SITE },

  // ── Treatments (20 live) ────────────────────────────────────────────────
  { path: '/treatments/skin/acne-treatment/', label: 'Acne and pimples', section: 'treatment', kind: 'condition', topics: ['acne'], lastModified: D_SITE },
  { path: '/treatments/skin/acne-scar-treatment/', label: 'Acne scar treatment', section: 'treatment', kind: 'procedure', topics: ['scars'], lastModified: D_SITE },
  { path: '/treatments/skin/melasma-treatment/', label: 'Melasma', section: 'treatment', kind: 'condition', topics: ['pigmentation'], lastModified: D_SITE },
  { path: '/treatments/skin/pigmentation-treatment/', label: 'Pigmentation and dark spots', section: 'treatment', kind: 'condition', topics: ['pigmentation'], lastModified: D_SITE },
  { path: '/treatments/skin/chemical-peels/', label: 'Chemical peels', section: 'treatment', kind: 'procedure', topics: ['peels', 'pigmentation'], lastModified: D_SITE },
  { path: '/treatments/skin/skin-rejuvenation/', label: 'Skin rejuvenation', section: 'treatment', kind: 'procedure', topics: ['rejuvenation'], lastModified: D_SITE },
  { path: '/treatments/skin/rosacea/', label: 'Rosacea', section: 'treatment', kind: 'condition', topics: ['rosacea'], lastModified: D_SITE },
  { path: '/treatments/laser/q-switched-laser/', label: 'Q-switched laser for pigmentation', section: 'treatment', kind: 'procedure', topics: ['q-switched', 'pigmentation'], lastModified: D_SITE },
  { path: '/treatments/laser/laser-hair-reduction/', label: 'Laser hair reduction', section: 'treatment', kind: 'procedure', topics: ['laser-hair'], lastModified: D_SITE },
  { path: '/treatments/hair/hair-loss-treatment/', label: 'Hair fall and thinning', section: 'treatment', kind: 'condition', topics: ['hair'], lastModified: D_SITE },
  { path: '/treatments/hair/prp-gfc/', label: 'PRP and GFC for hair thinning', section: 'treatment', kind: 'procedure', topics: ['hair'], lastModified: D_SITE },
  { path: '/treatments/hair/dandruff-scalp/', label: 'Dandruff and itchy scalp', section: 'treatment', kind: 'condition', topics: ['scalp'], lastModified: D_SITE },
  { path: '/treatments/aesthetics/hydrafacial/', label: 'HydraFacial and hydrodermabrasion', section: 'treatment', kind: 'procedure', topics: ['hydrafacial', 'rejuvenation'], lastModified: D_SITE },
  { path: '/treatments/aesthetics/microneedling/', label: 'Microneedling', section: 'treatment', kind: 'procedure', topics: ['scars', 'rejuvenation'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/eczema/', label: 'Eczema and dermatitis', section: 'treatment', kind: 'condition', topics: ['eczema', 'dry-skin'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/psoriasis/', label: 'Psoriasis', section: 'treatment', kind: 'condition', topics: ['psoriasis'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/vitiligo/', label: 'Vitiligo', section: 'treatment', kind: 'condition', topics: ['vitiligo'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/skin-allergies/', label: 'Skin allergy and itching', section: 'treatment', kind: 'condition', topics: ['allergy'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/fungal-infections/', label: 'Fungal infections', section: 'treatment', kind: 'condition', topics: ['fungal'], lastModified: D_SITE },
  { path: '/treatments/medical-dermatology/mole-evaluation/', label: 'Mole evaluation', section: 'treatment', kind: 'condition', topics: ['moles'], lastModified: D_SITE },

  // ── New treatment pages in this pack. Hidden until the doctor approves. ──
  { path: '/treatments/aesthetics/hifu-rf-skin-tightening/', label: 'HIFU and RF skin tightening', section: 'treatment', kind: 'procedure', topics: ['tightening'], lastModified: '2026-12-29', live: false },
  { path: '/treatments/medical-dermatology/wart-skin-tag-removal/', label: 'Wart, skin tag and mole removal', section: 'treatment', kind: 'procedure', topics: ['moles'], lastModified: '2026-12-29', live: false },

  // ── Area pages ──────────────────────────────────────────────────────────
  { path: '/locations/yelachenahalli/', label: 'Yelachenahalli', section: 'area', lastModified: D_SITE },
  { path: '/locations/kanakapura-road/', label: 'Kanakapura Road', section: 'area', lastModified: D_SITE },
  { path: '/locations/jp-nagar/', label: 'JP Nagar', section: 'area', lastModified: D_SITE },
  { path: '/locations/banashankari/', label: 'Banashankari', section: 'area', lastModified: D_SITE },
  { path: '/locations/jayanagar/', label: 'Jayanagar', section: 'area', lastModified: D_SITE },
  // New in this pack. Hidden until travel details are confirmed.
  { path: '/locations/konanakunte/', label: 'Konanakunte', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/uttarahalli/', label: 'Uttarahalli', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/kumaraswamy-layout/', label: 'Kumaraswamy Layout', section: 'area', lastModified: '2026-12-29', live: false },
  // Location pack. Seven more areas inside the real catchment, then two
  // route pages that serve the rest of the city. Hidden until confirmed.
  { path: '/locations/padmanabhanagar/', label: 'Padmanabhanagar', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/vasanthapura/', label: 'Vasanthapura', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/talaghattapura/', label: 'Talaghattapura', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/anjanapura/', label: 'Anjanapura', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/bannerghatta-road/', label: 'Bannerghatta Road', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/basavanagudi/', label: 'Basavanagudi', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/btm-layout/', label: 'BTM Layout', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/by-metro/', label: 'By Namma Metro', section: 'area', lastModified: '2026-12-29', live: false },
  { path: '/locations/by-road/', label: 'By road', section: 'area', lastModified: '2026-12-29', live: false },
  // Hub that links to every area and route page. Hidden until at least the
  // route pages are live.
  { path: '/locations/', label: 'Areas and directions', section: 'core', lastModified: '2026-12-29', live: false },

  // ── Kannada. Hidden until a Kannada speaker at the clinic has checked it. ─
  { path: '/kn/', label: 'ಕನ್ನಡ', section: 'core', lastModified: '2026-12-29', live: false },

  // ── Patient guides (labels are the plain-language titles proposed in
  //    ops/guide-retitle-map.csv) ───────────────────────────────────────────
  { path: '/blog/acne-scar-treatment-cost-bangalore/', label: 'Acne scar treatment cost in Bengaluru', section: 'guide', topics: ['scars'], lastModified: D_BLOG },
  { path: '/blog/acne-scars-versus-dark-marks/', label: 'Acne scars or dark marks: how to tell', section: 'guide', topics: ['acne', 'scars', 'pigmentation'], lastModified: D_BLOG },
  { path: '/blog/subcision-vs-mnrf-acne-scars/', label: 'Subcision or MNRF for acne scars', section: 'guide', topics: ['scars'], lastModified: D_BLOG },
  { path: '/blog/laser-hair-reduction-indian-skin/', label: 'Laser hair reduction on Indian skin', section: 'guide', topics: ['laser-hair'], lastModified: D_BLOG },
  { path: '/blog/melasma-sun-protection/', label: 'Melasma and sunscreen', section: 'guide', topics: ['pigmentation'], lastModified: D_BLOG },
  { path: '/blog/q-switched-laser-vs-chemical-peels-pigmentation/', label: 'Laser or chemical peel for pigmentation', section: 'guide', topics: ['pigmentation', 'peels', 'q-switched'], lastModified: D_BLOG },
  { path: '/blog/prp-vs-gfc-hair-loss/', label: 'PRP or GFC for hair loss', section: 'guide', topics: ['hair'], lastModified: D_BLOG },
  { path: '/blog/bengaluru-hard-water-hair-fall-solutions/', label: 'Hard water and hair fall in Bengaluru', section: 'guide', topics: ['hair', 'scalp'], lastModified: D_BLOG },
  { path: '/blog/dandruff-vs-scalp-psoriasis/', label: 'Dandruff or scalp psoriasis', section: 'guide', topics: ['scalp', 'psoriasis'], lastModified: D_BLOG },
  { path: '/blog/winter-dry-skin-barrier-repair-bengaluru/', label: 'Dry skin in Bengaluru winters', section: 'guide', topics: ['dry-skin', 'eczema'], lastModified: D_BLOG },
  { path: '/blog/dark-circles-treatment-bangalore/', label: 'Dark circles: causes and treatment', section: 'guide', topics: ['dark-circles', 'pigmentation'], lastModified: D_BLOG },
  { path: '/blog/hydrodermabrasion-versus-facial/', label: 'HydraFacial or a salon facial', section: 'guide', topics: ['hydrafacial', 'rejuvenation'], lastModified: D_BLOG },
  { path: '/blog/chemical-peels-vs-salon-bleaching/', label: 'Chemical peel or bleach', section: 'guide', topics: ['peels'], lastModified: D_BLOG },
  { path: '/blog/pre-bridal-dermatology-timeline-bengaluru/', label: 'Pre-bridal skin care: a 3 to 6 month plan', section: 'guide', topics: ['bridal', 'rejuvenation'], lastModified: D_BLOG },
  { path: '/blog/bridal-pre-event-beauty-countdown/', label: 'Skin care before a wedding or event', section: 'guide', topics: ['bridal', 'rejuvenation'], lastModified: D_BLOG },
  { path: '/blog/science-of-glass-skin-radiance/', label: 'What "glass skin" means and what helps', section: 'guide', topics: ['rejuvenation', 'hydrafacial'], lastModified: D_BLOG },
  { path: '/blog/scalp-glaze-hair-hydration-growth-factors/', label: 'Dry scalp and dull hair: what helps', section: 'guide', topics: ['hair', 'scalp'], lastModified: D_BLOG },
  // CONFIRM: move this page under /blog/ (redirect is in snippets/next.config.additions.ts)
  { path: '/laser-vs-hydrafacial/', label: 'Laser or HydraFacial: which suits you', section: 'guide', lastModified: D_SITE, topics: ['hydrafacial', 'pigmentation'] },

  // ── Policies ────────────────────────────────────────────────────────────
  { path: '/privacy-policy/', label: 'Privacy policy', section: 'policy', lastModified: D_SITE },
  { path: '/terms/', label: 'Terms of use', section: 'policy', lastModified: D_SITE },
  { path: '/medical-disclaimer/', label: 'Medical disclaimer', section: 'policy', lastModified: D_SITE },
  { path: '/editorial-policy/', label: 'Editorial policy', section: 'policy', lastModified: D_SITE },
  { path: '/cancellation-policy/', label: 'Cancellation policy', section: 'policy', lastModified: D_SITE },
];

/**
 * New guides. Each stays hidden until the doctor has approved it
 * (see guideIsLive in lib/content/guides/index.ts). lastModified becomes the
 * review date on the day it is approved.
 */
const guideEntries: Entry[] = guidePosts.map((post) => ({
  path: guidePath(post),
  label: post.label,
  section: 'guide' as const,
  topics: post.topics,
  lastModified: post.lastReviewed ?? DRAFTED_ON,
  live: guideIsLive(post),
}));

export const entries: Entry[] = [...baseEntries, ...guideEntries];

export const isLive = (e: Entry): boolean => e.live !== false;

export const liveEntries = (): Entry[] => entries.filter(isLive);

export const bySection = (section: Section): Entry[] =>
  liveEntries().filter((e) => e.section === section);

export function findEntry(path: string): Entry | undefined {
  return entries.find((e) => e.path === path);
}

/** True when the page may be shown. New pages call this and 404 until approved. */
export function pageIsLive(path: string): boolean {
  const e = findEntry(path);
  return e ? isLive(e) : false;
}

/** Guides that share at least one topic with the given page, most overlap first. */
export function relatedGuides(path: string, max = 3): Entry[] {
  const current = findEntry(path);
  if (!current?.topics?.length) return [];
  const topics = new Set<Topic>(current.topics);
  return bySection('guide')
    .filter((g) => g.path !== path)
    .map((g) => ({ g, score: (g.topics ?? []).filter((t) => topics.has(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((x) => x.g);
}

/** Treatment pages that share a topic with the given guide. */
export function relatedTreatments(path: string, max = 3): Entry[] {
  const current = findEntry(path);
  if (!current?.topics?.length) return [];
  const topics = new Set<Topic>(current.topics);
  return bySection('treatment')
    .filter((t) => t.path !== path && (t.topics ?? []).some((x) => topics.has(x)))
    .slice(0, max);
}
