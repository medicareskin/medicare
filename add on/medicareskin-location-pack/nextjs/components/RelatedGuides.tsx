/**
 * "Read next" links between treatment pages and guides.
 *
 * On a treatment page it lists up to three guides on the same topic.
 * On a guide it lists the matching treatment pages. Matching uses the
 * `topics` column in lib/content/registry.ts, so no page keeps its own list.
 *
 *   <RelatedGuides path="/treatments/skin/acne-scar-treatment/" />
 *   <RelatedGuides path="/blog/prp-vs-gfc-hair-loss/" />
 *
 * Renders nothing when there is no match. Server component.
 */

import Link from 'next/link';
import { findEntry, relatedGuides, relatedTreatments } from '../lib/content/registry';
import styles from './SiteFooterLinks.module.css';

export function RelatedGuides({ path, max = 3 }: { path: string; max?: number }) {
  const current = findEntry(path);
  if (!current) return null;

  const onGuide = current.section === 'guide';
  const items = onGuide ? relatedTreatments(path, max) : relatedGuides(path, max);
  if (items.length === 0) return null;

  const headingId = 'related-reading';
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {onGuide ? 'Treatment at the clinic' : 'Patient guides on this topic'}
      </h2>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.path}>
            <Link href={item.path} className={styles.link}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
