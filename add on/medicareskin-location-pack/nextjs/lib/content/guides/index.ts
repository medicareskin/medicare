/**
 * The nineteen new patient guides in this pack: twelve in the first batch,
 * seven in the second (injectables, glutathione, tattoo removal, carbon peel, IPL).
 *
 * Each guide is one data file in this folder. This index lists them and
 * decides when a guide may be shown.
 *
 * A guide is shown only when ALL of these are true:
 *   1. live: true
 *   2. datePublished and lastReviewed are set (the day the doctor approved it)
 *   3. confirm is empty (every clinic question answered or deleted)
 *
 * Until then its route returns 404 and it stays out of the sitemap, the
 * footer and the related links. Setting live: true on its own does nothing,
 * on purpose: medical text should not go public on a one-word change.
 */

import type { GuidePost } from './types';
import { co2VsMnrf } from './co2-laser-vs-mnrf-acne-scars';
import { downtimeAftercare } from './downtime-pain-aftercare-by-procedure';
import { rashCompared } from './eczema-psoriasis-or-fungal-infection';
import { hairFallTreatments } from './hair-fall-minoxidil-finasteride-prp';
import { tighteningCompared } from './hifu-rf-mnrf-skin-tightening';
import { hormonalAcne } from './hormonal-cystic-acne-adults';
import { lhrSessionsCost } from './laser-hair-reduction-sessions-cost-preparation';
import { laserToningMelasma } from './laser-toning-for-melasma';
import { microneedlingVsRoller } from './microneedling-clinic-vs-derma-roller';
import { questionsBeforeLaser } from './what-to-ask-before-laser-treatment';
import { chemicalPeelTypes } from './which-chemical-peel-for-which-problem';
import { laserSafeIndianSkin } from './which-laser-is-safe-for-indian-skin';
import { botoxGuide } from './botox-for-wrinkles-what-to-expect';
import { fillersGuide } from './dermal-fillers-uses-risks-safety';
import { skinBoostersGuide } from './skin-boosters-profhilo-polynucleotides';
import { glutathioneGuide } from './glutathione-for-skin-lightening-evidence';
import { tattooRemovalGuide } from './laser-tattoo-removal-sessions-risks';
import { carbonPeelGuide } from './carbon-laser-peel-what-it-does';
import { iplGuide } from './ipl-photofacial-indian-skin';

/** The day these drafts were written. Used as lastModified until a guide is reviewed. */
export const DRAFTED_ON = '2026-12-29';

/** Order here is the order on the blog index and in the footer. */
export const guidePosts: GuidePost[] = [
  laserSafeIndianSkin,
  lhrSessionsCost,
  co2VsMnrf,
  laserToningMelasma,
  tighteningCompared,
  chemicalPeelTypes,
  microneedlingVsRoller,
  hormonalAcne,
  hairFallTreatments,
  rashCompared,
  downtimeAftercare,
  questionsBeforeLaser,
  // Second batch, written 29 Dec 2026 after the first twelve were approved.
  botoxGuide,
  fillersGuide,
  skinBoostersGuide,
  glutathioneGuide,
  tattooRemovalGuide,
  carbonPeelGuide,
  iplGuide,
];

export const guidePath = (post: Pick<GuidePost, 'slug'>): string => `/blog/${post.slug}/`;

/** Reasons a guide is still held back. Empty when it is ready to show. */
export function guideHolds(post: GuidePost): string[] {
  const why: string[] = [];
  if (!post.live) why.push('live is false');
  if (!post.datePublished) why.push('datePublished is not set');
  if (!post.lastReviewed) why.push('lastReviewed is not set');
  if (post.confirm.length > 0) {
    why.push(`${post.confirm.length} clinic question(s) in confirm are still open`);
  }
  return why;
}

export const guideIsLive = (post: GuidePost): boolean => guideHolds(post).length === 0;

export const liveGuidePosts = (): GuidePost[] => guidePosts.filter(guideIsLive);

export function guideFor(slug: string): GuidePost | undefined {
  return guidePosts.find((post) => post.slug === slug);
}

// Tell the developer, in the build log, why a guide switched on is not showing.
for (const post of guidePosts) {
  if (post.live && !guideIsLive(post)) {
    const reasons = guideHolds(post).filter((r) => r !== 'live is false');
    console.warn(`[guides] ${post.slug} is marked live but held back: ${reasons.join('; ')}`);
  }
}
