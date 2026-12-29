/**
 * Layout for a patient guide built from a GuidePost object.
 *
 * Order, top to bottom, and why:
 *   breadcrumb -> H1 -> who reviewed it and when -> "In short" (the whole
 *   answer in 40 to 60 words) -> key facts -> the doctor's own note ->
 *   contents -> sections -> questions -> this clinic's details and fee ->
 *   references -> related pages -> review line -> disclaimer -> booking link
 *   -> JSON-LD
 *
 * The answer sits first because that is the passage search engines and AI
 * assistants lift, and what a reader on a phone wants before scrolling.
 *
 * If the 18 existing guides share a template of their own, feed that
 * template the same GuidePost and keep this order.
 *
 * Server component. No client JavaScript.
 */

import Link from 'next/link';
import { addressLine, clinic, doctor, hoursSummary } from '../../lib/clinic';
import type { DayName } from '../../lib/clinic';
import { consultation, feeRowFor, feeText } from '../../lib/content/fees';
import { guidePath } from '../../lib/content/guides';
import type { GuidePost, GuideTable } from '../../lib/content/guides/types';
import { findEntry, isLive } from '../../lib/content/registry';
import type { Entry } from '../../lib/content/registry';
import { guideGraph } from '../../lib/seo/schema';
import { FaqList } from '../FaqList';
import { JsonLd } from '../JsonLd';
import { ReviewedBy, longDate } from '../ReviewedBy';
import content from '../content.module.css';
import styles from './templates.module.css';

const WEEK: DayName[] = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
];

/** "Closed on Sunday." worked out from lib/clinic.ts, so it can never disagree with the hours. */
function closedLine(): string {
  const closed = WEEK.filter((day) => !clinic.hours.some((h) => h.days.includes(day)));
  return closed.length ? ` Closed on ${closed.join(' and ')}.` : '';
}

const anchor = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function DataTable({ table }: { table: GuideTable }) {
  const wide = table.columns.length > 3;
  return (
    <>
      {wide ? <p className={styles.swipeHint}>Swipe sideways to compare all columns.</p> : null}
      {/* Scrolls sideways on a phone; focusable so keyboard users can scroll it too. */}
      <div className={content.tableWrap} role="region" aria-label={table.caption} tabIndex={0}>
        <table className={wide ? `${content.table} ${styles.wide}` : content.table}>
          <caption className={content.caption}>{table.caption}</caption>
          <thead>
            <tr>
              {table.columns.map((column, i) =>
                column ? (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ) : (
                  <td key={`blank-${i}`} />
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={cell} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${row[0]}-${i}`}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className={content.note}>{table.note}</p> : null}
    </>
  );
}

export function GuidePageTemplate({ post }: { post: GuidePost }) {
  // The route already returns 404 for a guide that is not approved. This
  // keeps the template safe if it is ever rendered some other way.
  if (!post.datePublished || !post.lastReviewed) return null;

  const path = guidePath(post);
  const quals = doctor.qualifications.map((q) => q.name).join(', ');
  const feeRow = post.feePath ? feeRowFor(post.feePath) : undefined;
  const related = post.treatmentPaths
    .map((p) => findEntry(p))
    .filter((e): e is Entry => e !== undefined && isLive(e));

  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.crumbs}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/blog/">Patient guides</Link>
          </li>
          <li>
            <span aria-current="page">{post.label}</span>
          </li>
        </ol>
      </nav>

      <h1>{post.h1}</h1>

      <p className={styles.byline}>
        {post.byline === 'written' ? 'By' : 'Medically reviewed by'}{' '}
        <Link href={doctor.profilePath}>
          {doctor.name}, {quals}
        </Link>
        {' · Last reviewed '}
        <time dateTime={post.lastReviewed}>{longDate(post.lastReviewed)}</time>
      </p>

      <section aria-labelledby="in-short">
        <h2 id="in-short" className={styles.kicker}>
          In short
        </h2>
        <p className={styles.answer}>{post.quickAnswer}</p>
      </section>

      {post.keyFacts?.length ? (
        <dl className={content.facts} aria-label="Key facts">
          {post.keyFacts.map(([term, value]) => (
            <div key={term} className={content.fact}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {post.doctorNote ? (
        <section aria-labelledby="doctor-note">
          <h2 id="doctor-note" className={styles.kicker}>
            From {doctor.name}
          </h2>
          <blockquote className={styles.doctorNote}>
            <p>{post.doctorNote}</p>
          </blockquote>
        </section>
      ) : null}

      <nav aria-labelledby="on-this-page" className={styles.toc}>
        <h2 id="on-this-page" className={styles.kicker}>
          On this page
        </h2>
        <ul>
          {post.sections.map((section) => (
            <li key={section.heading}>
              <a href={`#${anchor(section.heading)}`}>{section.heading}</a>
            </li>
          ))}
          <li>
            <a href="#faq-heading">Questions patients ask</a>
          </li>
          <li>
            <a href="#at-this-clinic">At {clinic.shortName}</a>
          </li>
        </ul>
      </nav>

      {post.sections.map((section) => {
        const id = anchor(section.heading);
        return (
          <section key={id} aria-labelledby={id}>
            <h2 id={id}>{section.heading}</h2>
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
        );
      })}

      <FaqList faqs={post.faqs} />

      <section aria-labelledby="at-this-clinic">
        <h2 id="at-this-clinic">At {clinic.shortName}</h2>
        <p>
          Consultations are with{' '}
          <Link href={doctor.profilePath}>
            {doctor.name}, {quals}
          </Link>
          , {doctor.jobTitle}. The consultation fee is ₹{consultation.feeINR} (
          {consultation.includes.toLowerCase()}).
        </p>
        {feeRow ? (
          <p>
            {feeRow.name}:{' '}
            {feeRow.feeFromINR ? `${feeText(feeRow)}.` : 'fee given after examination.'}{' '}
            <Link href="/fees/">Fees and sessions</Link>
          </p>
        ) : null}
        <address className={styles.address}>
          {clinic.legalName}
          <br />
          {addressLine()}
          <br />
          {clinic.address.landmark}
          <br />
          {hoursSummary()}.{closedLine()}
          <br />
          <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>
          {' · '}
          <a href={clinic.directionsUrl} rel="noopener">
            Get directions
          </a>
        </address>
      </section>

      {post.references.length > 0 ? (
        <section aria-labelledby="references-heading">
          <h2 id="references-heading">References</h2>
          <ul>
            {post.references.map((ref) => (
              <li key={ref.url}>
                <a href={ref.url} rel="noopener">
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="related-pages">
          <h2 id="related-pages">Related pages</h2>
          <ul>
            {related.map((entry) => (
              <li key={entry.path}>
                <Link href={entry.path}>{entry.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ReviewedBy date={post.lastReviewed} aiAssisted={post.aiAssisted} byline={post.byline} />

      <p className={content.note}>
        This guide is general information for patients. It is not a diagnosis or a prescription.
        See a doctor about your own condition. <Link href="/medical-disclaimer/">Medical disclaimer</Link>
      </p>

      <p className={styles.cta}>
        <Link href="/book-appointment/">Book a consultation</Link>
        {' or call '}
        <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>.
      </p>

      <JsonLd
        data={guideGraph({
          path,
          headline: post.h1,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.lastReviewed,
          lastReviewed: post.lastReviewed,
          faqs: post.faqs,
          author: post.byline === 'written' ? 'doctor' : 'clinic',
          citations: post.references,
          crumbName: post.label,
        })}
      />
    </article>
  );
}
