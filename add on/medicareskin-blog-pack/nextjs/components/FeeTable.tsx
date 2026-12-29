/**
 * Fees and usual sessions, as a real table.
 *
 * For /fees/ and for the homepage "Five procedures" section, which today
 * promises a fee per session and shows none. Reads lib/content/fees.ts, so
 * a fee entered there appears here and on the matching treatment page.
 *
 * A plain HTML table is deliberate: answer engines and screen readers read
 * a table of "procedure / sessions / fee" more reliably than cards.
 *
 * Server component.
 */

import Link from 'next/link';
import { clinic } from '../lib/clinic';
import { consultation, feeRows, feeText } from '../lib/content/fees';
import styles from './content.module.css';

export function FeeTable({ asOf }: { asOf: string }) {
  const anyRange = feeRows.some((r) => r.feeFromINR);
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.caption}>
          Fees and usual sessions at {clinic.legalName}, as of {asOf}
        </caption>
        <thead>
          <tr>
            <th scope="col">Treatment</th>
            <th scope="col">Usual sessions</th>
            <th scope="col">Gap between sessions</th>
            <th scope="col">Downtime</th>
            <th scope="col">Fee</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{consultation.name}</th>
            <td>1</td>
            <td>Not applicable</td>
            <td>None</td>
            <td>₹{consultation.feeINR.toLocaleString('en-IN')}</td>
          </tr>
          {feeRows.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                <Link href={row.path}>{row.name}</Link>
              </th>
              <td>{row.sessions}</td>
              <td>{row.gap}</td>
              <td>{row.downtime}</td>
              <td>
                {feeText(row)}
                {row.feeDependsOn ? <span className={styles.sub}> {row.feeDependsOn}</span> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>
        {anyRange
          ? 'Ranges are for planning. Your fee is confirmed in writing after examination, before any treatment starts.'
          : 'Procedure fees are confirmed in writing after examination, before any treatment starts.'}{' '}
        Sessions and downtime are usual figures, not a promise of results.
      </p>
    </div>
  );
}
