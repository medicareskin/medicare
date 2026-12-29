/**
 * Hub for the area and route pages: one place that links to every one of
 * them, and says plainly that there is one clinic.
 *
 * It lists only pages that are live, so it is safe to deploy now. The hub
 * itself returns 404 until '/locations/' is set `live: true` in
 * lib/content/registry.ts. If the site already has a page at /locations/,
 * keep that page and add the two lists from this one to it.
 *
 * Do not add a list of every locality in Bengaluru here. Google's spam
 * policies treat text that merely lists the places a page wants to rank for
 * as keyword stuffing.
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '../../components/JsonLd';
import styles from '../../components/templates/templates.module.css';
import { addressLine, clinic, hoursSummary } from '../../lib/clinic';
import { bySection, pageIsLive } from '../../lib/content/registry';
import { routes } from '../../lib/content/routes';
import { buildMetadata } from '../../lib/seo/metadata';
import { simplePageGraph } from '../../lib/seo/schema';

const PATH = '/locations/';
const TITLE = 'Areas We Serve and How to Reach the Clinic';
const DESCRIPTION =
  'Medicare Skin & Cosmetic Clinic has one clinic, near Yelachenahalli Metro on Kanakapura Road, Bengaluru. Directions from nearby areas, by metro and by road.';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  noindex: !pageIsLive(PATH),
});

export default function Page() {
  if (!pageIsLive(PATH)) notFound();

  const routePaths = new Set(routes.map((r) => r.path));
  const live = bySection('area');
  const areas = live.filter((e) => !routePaths.has(e.path));
  const ways = live.filter((e) => routePaths.has(e.path));

  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <span aria-current="page">Areas and directions</span>
          </li>
        </ol>
      </nav>

      <h1>Where the clinic is, and how to reach it</h1>
      <p className={styles.answer}>
        {clinic.legalName} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes on foot
        from Yelachenahalli Metro on the Green Line. There are no branches. Patients come from the
        neighbourhoods around Kanakapura Road and, by metro, from across Bengaluru.
      </p>

      <section aria-labelledby="by-area">
        <h2 id="by-area">Directions from nearby areas</h2>
        <ul>
          {areas.map((entry) => (
            <li key={entry.path}>
              <Link href={entry.path}>{entry.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {ways.length > 0 ? (
        <section aria-labelledby="by-route">
          <h2 id="by-route">From the rest of Bengaluru</h2>
          <ul>
            {ways.map((entry) => (
              <li key={entry.path}>
                <Link href={entry.path}>{entry.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="address-hours">
        <h2 id="address-hours">Address and hours</h2>
        <address className={styles.address}>
          <strong>{clinic.legalName}</strong>
          <br />
          {addressLine()}
          <br />
          {clinic.address.landmark}
        </address>
        <p>{hoursSummary()}. Closed on Sunday.</p>
        <p>
          <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>
          {' · '}
          <a href={clinic.directionsUrl} rel="noopener">
            Open directions in Google Maps
          </a>
        </p>
      </section>

      <p className={styles.cta}>
        <Link href="/book-appointment/">Book a consultation</Link>
      </p>

      <JsonLd
        data={simplePageGraph(
          { path: PATH, name: TITLE, description: DESCRIPTION, dateModified: '2026-12-29' },
          [
            { name: 'Home', path: '/' },
            { name: 'Areas and directions', path: PATH },
          ],
        )}
      />
    </article>
  );
}
