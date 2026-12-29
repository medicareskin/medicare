/**
 * New area page. Safe to deploy now: it returns 404 and stays out of the
 * sitemap and footer until its path is set `live: true` in
 * lib/content/registry.ts, after the route details in lib/content/areas.ts
 * have been confirmed by the clinic.
 */

import { notFound } from 'next/navigation';
import { AreaPageTemplate } from '../../../components/templates/AreaPageTemplate';
import { areaFor } from '../../../lib/content/areas';
import { pageIsLive } from '../../../lib/content/registry';
import { buildMetadata } from '../../../lib/seo/metadata';

const PATH = '/locations/kumaraswamy-layout/';
const content = areaFor(PATH);

export const metadata = content
  ? buildMetadata({
      title: content.title,
      description: content.description,
      path: content.path,
      noindex: !pageIsLive(PATH),
    })
  : {};

export default function Page() {
  if (!content || !pageIsLive(PATH)) notFound();
  return <AreaPageTemplate content={content} />;
}
