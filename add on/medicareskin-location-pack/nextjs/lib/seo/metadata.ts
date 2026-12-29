/**
 * One way to build <title>, description, canonical, Open Graph and hreflang.
 *
 * Why: live titles end three different ways ("| Medicare", "| Medicare Skin",
 * "| Medicare Skin Bengaluru"). "Medicare" on its own is also the name of a
 * US health programme, so search and answer engines cannot tell which entity
 * a page belongs to. Every title now ends "| Medicare Skin Clinic".
 *
 * Usage in any page.tsx:
 *
 *   export const metadata = buildMetadata({
 *     title: 'Acne Scar Treatment in Bengaluru',
 *     description: 'Subcision, MNRF and fractional laser for acne scars ...',
 *     path: '/treatments/skin/acne-scar-treatment/',
 *   });
 */

import type { Metadata } from 'next';
import { SITE_URL, TITLE_SUFFIX, abs, clinic } from '../clinic';

/** Google shows roughly the first 60 to 65 characters of a title. */
const TITLE_SOFT_LIMIT = 65;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;

/**
 * Words the NMC guideline of 6 Oct 2026 lists as prohibited claims
 * (clause 8.1(iii)) or allows only when objectively verifiable (8.1(ix)).
 * A title or description containing one logs a warning in development, so a
 * person can judge it ("leading cause of hair fall" is fine; "leading clinic"
 * is not).
 */
const RESTRICTED_CLAIMS =
  /\b(best|no\.?\s?1|number one|top[- ]rated|leading|guaranteed?|100\s?%|miracle|permanent cure)\b/i;

export function pageTitle(title: string): string {
  const cleaned = title
    .replace(/\s*\|\s*Medicare( Skin)?( Clinic| Bengaluru)?\s*$/i, '')
    .trim();
  return `${cleaned} | ${TITLE_SUFFIX}`;
}

export interface MetadataInput {
  /** Without the brand suffix */
  title: string;
  description: string;
  /** Site path with trailing slash, e.g. '/fees/' */
  path: string;
  ogType?: 'website' | 'article' | 'profile';
  /** hreflang alternates, e.g. { 'en-IN': '/', 'kn-IN': '/kn/' } */
  languages?: Record<string, string>;
  locale?: string;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata(input: MetadataInput): Metadata {
  const title = pageTitle(input.title);
  const url = abs(input.path);

  if (process.env.NODE_ENV !== 'production') {
    const problems: string[] = [];
    if (title.length > TITLE_SOFT_LIMIT) {
      problems.push(`title is ${title.length} characters (aim for ${TITLE_SOFT_LIMIT} or fewer)`);
    }
    if (
      input.description.length < DESCRIPTION_MIN ||
      input.description.length > DESCRIPTION_MAX
    ) {
      problems.push(
        `description is ${input.description.length} characters (aim for ${DESCRIPTION_MIN} to ${DESCRIPTION_MAX})`,
      );
    }
    if (RESTRICTED_CLAIMS.test(`${title} ${input.description}`)) {
      problems.push('title or description contains a claim the NMC guideline restricts');
    }
    if (problems.length) console.warn(`[seo] ${input.path}: ${problems.join('; ')}`);
  }

  const languages = input.languages
    ? Object.fromEntries(Object.entries(input.languages).map(([lang, p]) => [lang, abs(p)]))
    : undefined;

  const openGraphBase = {
    url,
    title,
    description: input.description,
    siteName: clinic.legalName,
    locale: input.locale ?? 'en_IN',
  };

  return {
    // `absolute` stops a title template in the root layout adding a second suffix.
    title: { absolute: title },
    description: input.description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph:
      input.ogType === 'article'
        ? {
            ...openGraphBase,
            type: 'article',
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : { ...openGraphBase, type: input.ogType ?? 'website' },
    twitter: { card: 'summary_large_image', title, description: input.description },
    robots: input.noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
