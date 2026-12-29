/**
 * Footer link groups for the pages that nothing links to today.
 *
 * On the live site the menu, homepage and footer link to treatments, the
 * doctor, fees, contact and FAQs. The 17 guides, the About page, the five
 * area pages, Concerns and Patient information are reachable only through
 * the sitemap and a few cross-links. "Nearby areas" in the footer is plain
 * text. This component turns those into real links.
 *
 * Place it inside the existing <footer>, above the legal line:
 *
 *   <SiteFooterLinks />
 *
 * Also add one menu item, "Guides" -> /blog/, to the header navigation.
 *
 * Server component. Styles are in SiteFooterLinks.module.css and inherit the
 * site's fonts and colours; rename the classes to match the design system.
 */

import Link from 'next/link';
import { bySection, findEntry, type Entry } from '../lib/content/registry';
import styles from './SiteFooterLinks.module.css';

const GUIDES_SHOWN = 6;

function LinkList({ items }: { items: Entry[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.path}>
          <Link href={item.path} className={styles.link}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooterLinks() {
  const areas = bySection('area');
  const guides = bySection('guide').slice(0, GUIDES_SHOWN);
  const allGuides = findEntry('/blog/');
  const clinicPages = ['/about/', '/patient-information/', '/concerns/', '/kn/']
    .map((path) => findEntry(path))
    .filter((e): e is Entry => Boolean(e) && e!.live !== false);

  return (
    <nav aria-label="More pages" className={styles.wrap}>
      <div className={styles.group}>
        <h2 className={styles.heading}>Reaching us from</h2>
        <LinkList items={areas} />
        <p className={styles.note}>One clinic, in Jyothi Layout, Yelachenahalli.</p>
      </div>

      <div className={styles.group}>
        <h2 className={styles.heading}>Patient guides</h2>
        <LinkList items={allGuides ? [...guides, allGuides] : guides} />
      </div>

      <div className={styles.group}>
        <h2 className={styles.heading}>About the clinic</h2>
        <LinkList items={clinicPages} />
      </div>
    </nav>
  );
}
