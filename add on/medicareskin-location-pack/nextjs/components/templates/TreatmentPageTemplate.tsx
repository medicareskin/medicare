/**
 * Fallback layout for a treatment page built from a TreatmentContent object.
 *
 * If the project already has a treatment-page template (it does: the 20 live
 * pages share one), feed that template the same content object and use this
 * file only as the checklist of what a citable page contains, in order:
 *
 *   breadcrumb -> H1 -> direct answer -> quick facts -> sections -> FAQs
 *   -> references -> related guides -> reviewed-by line -> booking link
 *   -> JSON-LD
 *
 * Server component.
 */

import Link from 'next/link';
import { clinic } from '../../lib/clinic';
import type { TreatmentContent } from '../../lib/content/treatments/types';
import { treatmentGraph } from '../../lib/seo/schema';
import { FaqList } from '../FaqList';
import { JsonLd } from '../JsonLd';
import { QuickFacts } from '../QuickFacts';
import { RelatedGuides } from '../RelatedGuides';
import { ReviewedBy } from '../ReviewedBy';
import styles from './templates.module.css';

export function TreatmentPageTemplate({ content }: { content: TreatmentContent }) {
  const last = content.crumbs.length - 1;
  return (
    <article className={styles.page}>
      <nav aria-label="Breadcrumb">
        <ol className={styles.crumbs}>
          {content.crumbs.map((crumb, i) => (
            <li key={crumb.path}>
              {i === last ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <Link href={crumb.path}>{crumb.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <h1>{content.h1}</h1>
      <p className={styles.answer}>{content.directAnswer}</p>

      <QuickFacts path={content.path} />

      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
          {section.bullets ? (
            <ul>
              {section.bullets.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <FaqList faqs={content.faqs} />

      {content.references.length > 0 ? (
        <section aria-labelledby="references-heading">
          <h2 id="references-heading">References</h2>
          <ul>
            {content.references.map((ref) => (
              <li key={ref.url}>
                <a href={ref.url} rel="noopener">
                  {ref.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <RelatedGuides path={content.path} />

      <ReviewedBy date={content.lastReviewed} aiAssisted={content.aiAssisted} />

      <p className={styles.cta}>
        <Link href="/book-appointment/">Book a consultation</Link>
        {' or call '}
        <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>.
      </p>

      <JsonLd
        data={treatmentGraph({
          path: content.path,
          name: content.h1,
          description: content.description,
          kind: content.kind,
          lastReviewed: content.lastReviewed,
          crumbs: content.crumbs,
          faqs: content.faqs,
        })}
      />
    </article>
  );
}
