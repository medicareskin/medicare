import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { breadcrumbs, jsonLd, meta } from '@/lib/metadata';
import { brandClinic, signatureTreatments, waHref } from '@/lib/brand-clinic';
import { approvedFeeLabel } from '@/lib/pricing';
import { WhatsAppIcon } from '@/components/brand/Icon';
import { BookingBand, Crumbs, FaqList, faqSchema, type Faq } from '@/components/brand/Sections';

/*
 * /fees/ (Website Kit v2 page-fees.html). Fees are allowed patient information under
 * the NMC guidelines; offers and discounts are not used. A fee shows only once the
 * clinic has signed it off in src/lib/pricing.ts (approvedPrices). Until then the
 * page says the fee is given after examination: nothing is invented.
 */
export const metadata: Metadata = meta(
  'Dermatology Fees and Sessions, Kanakapura Road | Medicare Skin Clinic',
  'Consultation fee and typical number of sessions, gaps and downtime for laser hair reduction, peels, acne scar treatment, PRP and HIFU.',
  '/fees/'
);

const FAQS: Faq[] = [
  {
    q: 'Why is the fee given per session?',
    a: <>Each procedure is repeated a few times, and the number of sessions depends on your skin and how it responds. You get the expected number and the total before you start.</>,
    text: 'Each procedure is repeated a few times, and the number of sessions depends on your skin and how it responds. You get the expected number and the total before you start.',
  },
  {
    q: 'Can I know the fee before I book?',
    a: <>Yes. Call or WhatsApp <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a> and ask about the treatment you are interested in. The exact plan is confirmed after Dr. Sujay examines you.</>,
    text: `Yes. Call or WhatsApp ${site.phoneDisplay} and ask about the treatment you are interested in. The exact plan is confirmed after Dr. Sujay examines you.`,
  },
  {
    q: 'Are medicines included?',
    a: <>No. Medicines and skin care products are prescribed and bought separately.</>,
    text: 'No. Medicines and skin care products are prescribed and bought separately.',
  },
];

const fee = (id: string) => approvedFeeLabel(id) ?? 'Given after examination';

export default function FeesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${site.url}/fees/#webpage`, url: `${site.url}/fees/`, name: 'Fees and number of sessions', about: { '@id': `${site.url}/#clinic` }, inLanguage: 'en-IN' },
      faqSchema(FAQS, `${site.url}/fees/`),
    ],
  };
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Fees and sessions', path: '/fees/' }])) }} />
      <div className="ms-container">
        <Crumbs current="Fees and sessions" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Fees</p>
          <h1>Fees and number of sessions</h1>
          <p className="ms-lead">
            The usual number of sessions, gap and downtime for procedures at the clinic, and the fee per session. Your exact plan and its total cost are given to you in writing after Dr. Sujay examines you.
          </p>
          <div className="ms-hero__actions" data-hide-fab>
            <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
            <a className="ms-link-icon ms-link-quiet" href={waHref('fees')} rel="noopener"><WhatsAppIcon /> Ask about a fee on WhatsApp</a>
          </div>
        </header>
      </div>

      <section className="ms-section ms-section--flush-top" aria-labelledby="fees-title">
        <div className="ms-container">
          <h2 className="ms-sr-only" id="fees-title">Fees and usual sessions</h2>
          <table className="ms-fees-table">
            <thead>
              <tr><th scope="col">Treatment</th><th scope="col">Usual sessions</th><th scope="col">Gap</th><th scope="col">Downtime</th><th scope="col">Fee per session</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Consultation<span className="ms-fees-table__note">Examination and a written plan</span></th>
                <td data-label="Usual sessions">1</td>
                <td data-label="Gap">&ndash;</td>
                <td data-label="Downtime">None</td>
                <td data-label="Fee per session">{approvedFeeLabel('consultation') ?? 'Told to you when we confirm your time'}</td>
              </tr>
              {signatureTreatments.map((t) => (
                <tr key={t.id}>
                  <th scope="row" id={t.id}>{t.href.startsWith('/fees/') ? t.name : <Link href={t.href}>{t.name}</Link>}<span className="ms-fees-table__note">{t.note}</span></th>
                  <td data-label="Usual sessions">{t.sessions}</td>
                  <td data-label="Gap">{t.gap}</td>
                  <td data-label="Downtime">{t.downtimeLong}</td>
                  <td data-label="Fee per session">{fee(t.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ms-glance__note">Usual ranges for planning, not a promise of results. Medicines and products are charged separately.</p>

          <div className="ms-fees-notes">
            <div>
              <h3>Treatment of skin conditions</h3>
              <p>For allergies, eczema, fungal infections, acne and other conditions, you pay the consultation fee; medicines are prescribed and bought separately.</p>
            </div>
            <div>
              <h3>Paying</h3>
              <p>You pay per session, after it is done, by {brandClinic.payment.slice(0, -1).join(', ')} or {brandClinic.payment.at(-1)}.</p>
            </div>
            <div>
              <h3>Your plan in writing</h3>
              <p>Before any procedure you get the number of sessions, the fee per session and the total. Nothing is added without asking you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-section ms-tone-sand" aria-labelledby="faq-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Questions</p>
            <h2 id="faq-title">About fees</h2>
          </header>
          <FaqList items={FAQS} />
        </div>
      </section>

      <BookingBand />
    </div>
  );
}
