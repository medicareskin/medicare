/**
 * New page: wart, skin tag and mole removal.
 *
 * Safe to deploy now. While the path is `live: false` in
 * lib/content/registry.ts the route returns 404 and stays out of the sitemap
 * and footer. It goes live when the doctor has approved the content.
 */

import { notFound } from 'next/navigation';
import { TreatmentPageTemplate } from '../../../../components/templates/TreatmentPageTemplate';
import { pageIsLive } from '../../../../lib/content/registry';
import { wartSkinTag } from '../../../../lib/content/treatments/wart-skin-tag-removal';
import { buildMetadata } from '../../../../lib/seo/metadata';

export const metadata = buildMetadata({
  title: wartSkinTag.title,
  description: wartSkinTag.description,
  path: wartSkinTag.path,
  noindex: !pageIsLive(wartSkinTag.path),
});

export default function Page() {
  if (!pageIsLive(wartSkinTag.path)) notFound();
  return <TreatmentPageTemplate content={wartSkinTag} />;
}
