/**
 * Replaces the current sitemap.
 *
 * What changes:
 *  - lastModified comes from each page's own row in lib/content/registry.ts,
 *    not from the build date. Today 45 URLs share 23 Dec 2026 and 18 share
 *    16 Dec 2026, which tells Google nothing about what actually changed.
 *  - changeFrequency and priority are gone. Google ignores both.
 *  - Pages marked live: false stay out until the clinic approves them.
 *
 * If the project already has app/sitemap.ts, replace its body with this one
 * and keep any extra URLs it adds by hand.
 */

import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/clinic';
import { liveEntries } from '../lib/content/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  return liveEntries().map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: entry.lastModified,
  }));
}
