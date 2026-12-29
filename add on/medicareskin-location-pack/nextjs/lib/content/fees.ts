/**
 * Fees and usual sessions.
 *
 * Sessions, gaps and downtime are copied from the live homepage (29 Dec 2026).
 * Every procedure fee is null because the site publishes none: the homepage
 * section promises "fee per session for each procedure" and each card then
 * reads "Given after examination".
 *
 * Fill feeFromINR and feeToINR with the clinic's real range per session.
 * The NMC guideline of 6 Oct 2026 permits factual declaration of charges
 * (8.1(x), 8.2(ii)); it bars discounts and offers that solicit. So: ranges
 * yes, "offer" or "discount" wording no.
 *
 * While a fee is null the table shows "Given after examination", exactly as
 * the site does today.
 */

export interface FeeRow {
  name: string;
  /** Where the name links to today. */
  path: string;
  /** The treatment page this row belongs to, when that differs from `path`. */
  pagePath?: string;
  sessions: string;
  gap: string;
  downtime: string;
  /** Per session, in rupees. CONFIRM with the clinic. */
  feeFromINR: number | null;
  feeToINR: number | null;
  /** What moves the fee within the range, in a few words. CONFIRM. */
  feeDependsOn: string | null;
}

export const consultation = {
  name: 'Consultation',
  includes: 'Examination and a written plan',
  feeINR: 700,
};

export const feeRows: FeeRow[] = [
  {
    name: 'Acne scar treatment',
    path: '/treatments/skin/acne-scar-treatment/',
    sessions: '3 to 6',
    gap: '4 to 6 weeks',
    downtime: 'Redness for 2 to 5 days',
    feeFromINR: null,
    feeToINR: null,
    feeDependsOn: null,
  },
  {
    name: 'Laser hair reduction',
    path: '/treatments/laser/laser-hair-reduction/',
    sessions: '6 to 8',
    gap: '4 to 6 weeks',
    downtime: 'Redness for a few hours',
    feeFromINR: null,
    feeToINR: null,
    feeDependsOn: null,
  },
  {
    name: 'Chemical peels',
    path: '/treatments/skin/chemical-peels/',
    sessions: '4 to 6',
    gap: '2 to 4 weeks',
    downtime: 'Light peeling for 2 to 5 days',
    feeFromINR: null,
    feeToINR: null,
    feeDependsOn: null,
  },
  {
    name: 'PRP for hair thinning',
    path: '/treatments/hair/prp-gfc/',
    sessions: '3 to 4, then occasional top-ups',
    gap: 'About 4 weeks',
    downtime: 'Scalp tenderness for a day',
    feeFromINR: null,
    feeToINR: null,
    feeDependsOn: null,
  },
  {
    name: 'HIFU and RF skin tightening',
    // Links to the fees anchor, as the live site does. Once the new page is
    // approved, change `path` to the value of `pagePath`.
    path: '/fees/#hifu-rf',
    pagePath: '/treatments/aesthetics/hifu-rf-skin-tightening/',
    sessions: 'Usually 1',
    gap: 'Repeat after about a year if needed',
    downtime: 'Mild redness or tenderness for a few days',
    feeFromINR: null,
    feeToINR: null,
    feeDependsOn: null,
  },
];

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** "₹3,000 to ₹6,000 per session", "From ₹3,000 per session" or the fallback line. */
export function feeText(row: Pick<FeeRow, 'feeFromINR' | 'feeToINR'>): string {
  const { feeFromINR: from, feeToINR: to } = row;
  if (from && to && to > from) return `${inr(from)} to ${inr(to)} per session`;
  if (from) return `From ${inr(from)} per session`;
  return 'Given after examination';
}

export function feeRowFor(path: string): FeeRow | undefined {
  return feeRows.find((r) => r.path === path || r.pagePath === path);
}
