/**
 * "Where we are" block for treatment pages and guides.
 *
 * This is how a treatment gets its local relevance: the treatment page says
 * where the one clinic is and links to the area pages. It replaces the idea
 * of a separate page for every treatment in every locality, which would be
 * hundreds of near-identical pages (see LOCATIONS.md).
 *
 *   <NearbyAreas />
 *
 * Lists only area and route pages that are live. Server component.
 */

import Link from 'next/link';
import { clinic } from '../lib/clinic';
import { bySection } from '../lib/content/registry';
import styles from './SiteFooterLinks.module.css';

export function NearbyAreas({ max = 12 }: { max?: number }) {
  const areas = bySection('area').slice(0, max);
  if (areas.length === 0) return null;
  return (
    <section aria-labelledby="where-we-are">
      <h2 id="where-we-are" className={styles.heading}>
        Where we are
      </h2>
      <p>
        One clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes on foot from Yelachenahalli
        Metro. <a href={clinic.directionsUrl}>Get directions</a>
      </p>
      <ul className={styles.list}>
        {areas.map((entry) => (
          <li key={entry.path}>
            <Link href={entry.path} className={styles.link}>
              {entry.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
