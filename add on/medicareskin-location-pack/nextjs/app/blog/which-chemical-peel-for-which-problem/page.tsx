/**
 * Patient guide. Its text, review date and on/off switch are in
 * lib/content/guides/which-chemical-peel-for-which-problem.ts
 * The route returns 404 whenever the guide is switched off there.
 */

import { notFound } from 'next/navigation';
import { GuidePageTemplate } from '../../../components/templates/GuidePageTemplate';
import { guideIsLive, guidePath } from '../../../lib/content/guides';
import { chemicalPeelTypes as post } from '../../../lib/content/guides/which-chemical-peel-for-which-problem';
import { buildMetadata } from '../../../lib/seo/metadata';

export const metadata = buildMetadata({
  title: post.title,
  description: post.description,
  path: guidePath(post),
  ogType: 'article',
  noindex: !guideIsLive(post),
  publishedTime: post.datePublished ?? undefined,
  modifiedTime: post.lastReviewed ?? undefined,
});

export default function Page() {
  if (!guideIsLive(post)) notFound();
  return <GuidePageTemplate post={post} />;
}
