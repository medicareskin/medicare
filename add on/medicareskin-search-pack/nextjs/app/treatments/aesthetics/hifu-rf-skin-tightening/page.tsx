/**
 * New page: HIFU and RF skin tightening.
 *
 * Safe to deploy now. While the path is `live: false` in
 * lib/content/registry.ts the route returns 404 and stays out of the sitemap
 * and footer. It goes live when the doctor has approved the content.
 */

import { notFound } from 'next/navigation';
import { TreatmentPageTemplate } from '../../../../components/templates/TreatmentPageTemplate';
import { pageIsLive } from '../../../../lib/content/registry';
import { hifuRf } from '../../../../lib/content/treatments/hifu-rf-skin-tightening';
import { buildMetadata } from '../../../../lib/seo/metadata';

export const metadata = buildMetadata({
  title: hifuRf.title,
  description: hifuRf.description,
  path: hifuRf.path,
  noindex: !pageIsLive(hifuRf.path),
});

export default function Page() {
  if (!pageIsLive(hifuRf.path)) notFound();
  return <TreatmentPageTemplate content={hifuRf} />;
}
