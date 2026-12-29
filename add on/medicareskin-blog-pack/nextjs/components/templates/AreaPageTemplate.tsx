/**
 * Fallback layout for an area page built from an AreaContent object.
 * Mirrors the structure of the five live area pages: quick answer, how to
 * reach us, address and hours, treatments, questions.
 *
 * Blocks whose content is still null are left out, so a half-filled page
 * never shows an empty heading.
 *
 * Server component.
 */

import Link from 'next/link';
import { addressLine, clinic, hoursSummary } from '../../lib/clinic';
import type { AreaContent } from '../../lib/content/areas';
import { bySection } from '../../lib/content/registry';
import { areaGraph } from '../../lib/seo/schema';
import { FaqList } from '../FaqList';
import { JsonLd } from '../JsonLd';
import styles from './templates.module.css';

const TREATMENTS_SHOWN = 8;

export function AreaPageTemplate({ content }: { content: AreaContent }) {
  const treatments = bySection('treatment').slice(0, TREATMENTS_SHOWN);
  const hasRoute = content.metro || content.road || content.bus || content.travelTime;

  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/contact/">Directions and hours</Link>
          </li>
          <li>
            <span aria-current="page">{content.areaName}</span>
          </li>
        </ol>
      </nav>

      <h1>{content.h1}</h1>

      <section aria-labelledby="quick-answer">
        <h2 id="quick-answer">Quick answer</h2>
        <p className={styles.answer}>{content.quickAnswer}</p>
      </section>

      {hasRoute ? (
        <section aria-labelledby="reach-us">
          <h2 id="reach-us">How to reach us from {content.areaName}</h2>
          {content.travelTime ? <p>{content.travelTime}</p> : null}
          {content.metro ? (
            <>
              <h3>By Namma Metro</h3>
              <p>{content.metro}</p>
            </>
          ) : null}
          {content.road ? (
            <>
              <h3>By road</h3>
              <p>{content.road}</p>
            </>
          ) : null}
          {content.bus ? (
            <>
              <h3>By bus</h3>
              <p>{content.bus}</p>
            </>
          ) : null}
          <p>
            <a href={clinic.directionsUrl} rel="noopener">
              Open directions in Google Maps
            </a>
          </p>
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
        </p>
      </section>

      {content.localities.length > 0 ? (
        <p>Patients visit from {content.localities.join(', ')}.</p>
      ) : null}

      <section aria-labelledby="care">
        <h2 id="care">Skin, hair and laser care</h2>
        <ul>
          {treatments.map((t) => (
            <li key={t.path}>
              <Link href={t.path}>{t.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/treatments/">All treatments</Link>
          </li>
        </ul>
      </section>

      <FaqList faqs={content.faqs} heading={`Questions from ${content.areaName} patients`} />

      <p className={styles.cta}>
        <Link href="/book-appointment/">Book a consultation</Link>
      </p>

      <JsonLd
        data={areaGraph({
          path: content.path,
          areaName: content.areaName,
          name: content.h1,
          description: content.description,
          dateModified: content.lastReviewed,
          faqs: content.faqs,
        })}
      />
    </article>
  );
}
