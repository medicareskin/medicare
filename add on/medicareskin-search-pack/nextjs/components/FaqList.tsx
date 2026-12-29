/**
 * Questions and answers as native <details>, with no client JavaScript.
 *
 * Pass the same array to faqNode() in lib/seo/schema.ts so the markup and the
 * visible text can never drift apart:
 *
 *   const faqs = [{ question: '...', answer: '...' }];
 *   <FaqList faqs={faqs} />
 *   <JsonLd data={treatmentGraph({ ..., faqs })} />
 *
 * Writing rule for answers: the first sentence is the answer. "No.", "Usually
 * 3 to 4 sessions.", "Yes, when ...". The FAQ page already does this well.
 *
 * Server component.
 */

import type { Faq } from '../lib/seo/schema';
import styles from './content.module.css';

export function FaqList({ faqs, heading = 'Questions patients ask' }: { faqs: Faq[]; heading?: string }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading">{heading}</h2>
      {faqs.map((faq) => (
        <details key={faq.question} className={styles.faq}>
          <summary className={styles.faqQuestion}>{faq.question}</summary>
          <p className={styles.faqAnswer}>{faq.answer}</p>
        </details>
      ))}
    </section>
  );
}
