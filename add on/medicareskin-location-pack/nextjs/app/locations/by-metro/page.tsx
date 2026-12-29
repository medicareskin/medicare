/**
 * "How to reach us" page. Safe to deploy now: it returns 404 and stays out of
 * the sitemap and footer until its path is set `live: true` in
 * lib/content/registry.ts, after the routes in lib/content/routes.ts have been
 * confirmed by the clinic.
 */

import { notFound } from 'next/navigation';
import { RoutePageTemplate } from '../../../components/templates/RoutePageTemplate';
import { pageIsLive } from '../../../lib/content/registry';
import { routeFor } from '../../../lib/content/routes';
import { buildMetadata } from '../../../lib/seo/metadata';

const PATH = '/locations/by-metro/';
const content = routeFor(PATH);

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
  return <RoutePageTemplate content={content} />;
}
