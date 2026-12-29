/**
 * EXAMPLE ONLY. Do not replace app/layout.tsx with this file.
 * It shows the three lines to add to the existing root layout.
 *
 *  1. metadataBase and a default title, so no page can ship without a
 *     canonical host or with the bare word "Medicare" as its brand.
 *  2. <JsonLd data={siteGraph()} /> once, so every page carries the same
 *     clinic, doctor and website nodes.
 *  3. <SiteFooterLinks /> inside the existing footer.
 *
 * FIRST check whether the site already prints JSON-LD (CHECKS.md, step 2).
 * If it does, merge fields into the existing block and do not add a second
 * MedicalClinic node.
 */

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { JsonLd } from '../components/JsonLd';
import { SiteFooterLinks } from '../components/SiteFooterLinks';
import { SITE_URL, TITLE_SUFFIX, clinic } from '../lib/clinic';
import { siteGraph } from '../lib/seo/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Dermatologist in Yelachenahalli, Bengaluru | ${TITLE_SUFFIX}`,
    template: `%s | ${TITLE_SUFFIX}`,
  },
  description: clinic.description,
  applicationName: clinic.legalName,
  // Add once each property is verified:
  // verification: { google: '...', other: { 'msvalidate.01': '...' } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        {/* existing header */}
        {children}
        <footer>
          {/* existing footer columns */}
          <SiteFooterLinks />
          {/* existing legal line */}
        </footer>
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
