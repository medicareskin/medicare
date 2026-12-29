/**
 * Layout for a "how to reach us" page built from a RouteContent object
 * (lib/content/routes.ts): the answer, route tables, the address and hours
 * from lib/clinic.ts, and questions.
 *
 * Server component.
 */

import Link from 'next/link';
import { addressLine, clinic, hoursSummary } from '../../lib/clinic';
import type { RouteContent } from '../../lib/content/routes';
import { simplePageGraph } from '../../lib/seo/schema';
import { FaqList } from '../FaqList';
import { JsonLd } from '../JsonLd';
import { DataTable } from './GuidePageTemplate';
import styles from './templates.module.css';

export function RoutePageTemplate({ content }: { content: RouteContent }) {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Areas and directions', path: '/locations/' },
    { name: content.label, path: content.path },
  ];
  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/locations/">Areas and directions</Link>
          </li>
          <li>
            <span aria-current="page">{content.label}</span>
          </li>
        </ol>
      </nav>

      <h1>{content.h1}</h1>

      <section aria-labelledby="in-short">
        <h2 id="in-short" className={styles.kicker}>
          In short
        </h2>
        <p className={styles.answer}>{content.quickAnswer}</p>
      </section>

      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
          {section.table ? <DataTable table={section.table} /> : null}
          {section.bullets ? (
            <ul>
              {section.bullets.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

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

      <FaqList faqs={content.faqs} heading="Questions about getting here" />

      <p className={styles.cta}>
        <Link href="/book-appointment/">Book a consultation</Link>
      </p>

      <JsonLd
        data={simplePageGraph(
          {
            path: content.path,
            name: content.h1,
            description: content.description,
            dateModified: content.lastReviewed,
          },
          crumbs,
          content.faqs,
        )}
      />
    </article>
  );
}
