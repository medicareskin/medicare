/**
 * The four facts patients ask first, directly under the opening answer of a
 * treatment page: sessions, gap, downtime, fee. Plus who performs it, when
 * the clinic has confirmed that for the procedure.
 *
 * The homepage already states these for five procedures; the treatment pages
 * say only "multiple sessions may be needed". This puts the same figures on
 * the page that is meant to answer the question.
 *
 *   <QuickFacts path="/treatments/skin/acne-scar-treatment/" />
 *   <QuickFacts path="..." performedBy="Dr. Sujay M, MBBS, DDVL" />
 *
 * Reads lib/content/fees.ts. Renders nothing if the page has no row there.
 * Server component.
 */

import { feeRowFor, feeText } from '../lib/content/fees';
import styles from './content.module.css';

export function QuickFacts({ path, performedBy }: { path: string; performedBy?: string }) {
  const row = feeRowFor(path);
  if (!row) return null;

  const facts: Array<[string, string]> = [
    ['Usual sessions', row.sessions],
    ['Gap between sessions', row.gap],
    ['Downtime', row.downtime],
    ['Fee', feeText(row)],
  ];
  // Shown only when stated, so the page never guesses who does the procedure.
  if (performedBy) facts.push(['Performed by', performedBy]);

  return (
    <dl className={styles.facts} aria-label={`${row.name}: quick facts`}>
      {facts.map(([term, value]) => (
        <div key={term} className={styles.fact}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
