/**
 * Author and review line for medical pages.
 *
 * Shows who reviewed the page, the registration number and the date, which
 * the NMC guideline expects on electronic communication (name,
 * qualifications, registration status and number). Set `aiAssisted` when any
 * part of the page was drafted with an AI tool: clause 7.2 requires such
 * content to carry a mark.
 *
 *   <ReviewedBy date="2026-12-08" />
 *   <ReviewedBy date="2027-01-10" aiAssisted />
 *
 * Server component.
 */

import Link from 'next/link';
import { doctor } from '../lib/clinic';
import styles from './content.module.css';

function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

export function ReviewedBy({ date, aiAssisted = false }: { date: string; aiAssisted?: boolean }) {
  const quals = doctor.qualifications.map((q) => q.name).join(', ');
  const reg = doctor.registration;
  return (
    <p className={styles.reviewed}>
      Medically reviewed by{' '}
      <Link href={doctor.profilePath}>
        {doctor.name}, {quals}
      </Link>
      , {doctor.jobTitle}. {reg.council} Reg. No. {reg.number}. Last reviewed{' '}
      <time dateTime={date}>{longDate(date)}</time>.
      {aiAssisted ? (
        <> Drafted with AI assistance, then edited and approved by the doctor.</>
      ) : null}
    </p>
  );
}
