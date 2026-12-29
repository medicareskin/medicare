/**
 * Kannada clinic page at /kn/.
 *
 * Safe to deploy now: it returns 404 until '/kn/' is set `live: true` in
 * lib/content/registry.ts, after a Kannada speaker at the clinic has checked
 * lib/content/kn.ts.
 *
 * When it goes live, add the matching hreflang to the English homepage so
 * the pair points at each other:
 *
 *   export const metadata = buildMetadata({
 *     title: 'Dermatologist in Yelachenahalli, Bengaluru',
 *     description: '...',
 *     path: '/',
 *     languages: { 'en-IN': '/', 'kn-IN': '/kn/', 'x-default': '/' },
 *   });
 *
 * The wrapper carries lang="kn" so browsers, screen readers and crawlers
 * treat the text as Kannada even though <html> says English.
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '../../components/JsonLd';
import styles from '../../components/templates/templates.module.css';
import { clinic, doctor } from '../../lib/clinic';
import { kn } from '../../lib/content/kn';
import { pageIsLive } from '../../lib/content/registry';
import { buildMetadata } from '../../lib/seo/metadata';
import { graph, webPageNode } from '../../lib/seo/schema';

const PATH = '/kn/';

export const metadata = buildMetadata({
  title: kn.title,
  description: kn.description,
  path: PATH,
  locale: 'kn_IN',
  languages: { 'en-IN': '/', 'kn-IN': PATH, 'x-default': '/' },
  noindex: !pageIsLive(PATH),
});

export default function Page() {
  if (!pageIsLive(PATH)) notFound();

  return (
    <article lang="kn" className={styles.page}>
      <p>
        <Link href="/" lang="en" hrefLang="en-IN">
          {kn.englishLink}
        </Link>
      </p>

      <h1>{kn.h1}</h1>
      <p className={styles.answer}>{kn.lead}</p>

      <section aria-labelledby="kn-address">
        <h2 id="kn-address">{kn.addressHeading}</h2>
        <address className={styles.address}>{kn.address}</address>
        <p>{kn.landmark}</p>
        <p>
          <a href={clinic.directionsUrl} rel="noopener">
            {kn.directionsLabel}
          </a>
        </p>
      </section>

      <section aria-labelledby="kn-hours">
        <h2 id="kn-hours">{kn.hoursHeading}</h2>
        <p>{kn.hours}</p>
      </section>

      <section aria-labelledby="kn-fee">
        <h2 id="kn-fee">{kn.feeHeading}</h2>
        <p>{kn.fee.replace('{fee}', String(clinic.consultationFeeINR))}</p>
      </section>

      <section aria-labelledby="kn-booking">
        <h2 id="kn-booking">{kn.bookingHeading}</h2>
        <p>{kn.booking}</p>
        <p className={styles.cta}>
          <a href={`tel:${clinic.phoneE164}`}>
            {kn.callLabel}: {clinic.phoneDisplay}
          </a>
        </p>
        <p className={styles.cta}>
          <a href={clinic.whatsappUrl} rel="noopener">
            {kn.whatsappLabel}
          </a>
        </p>
      </section>

      <section aria-labelledby="kn-languages">
        <h2 id="kn-languages">{kn.languagesHeading}</h2>
        <p>{kn.languages}</p>
      </section>

      <section aria-labelledby="kn-treatments">
        <h2 id="kn-treatments">{kn.treatmentsHeading}</h2>
        <ul>
          {kn.treatments.map((t) => (
            <li key={t.path}>
              <Link href={t.path}>{t.label}</Link>
            </li>
          ))}
        </ul>
        <p>{kn.treatmentsNote}</p>
      </section>

      <p>
        {kn.doctorName}, MBBS, DDVL. {kn.registration} {doctor.registration.number}.
      </p>
      <p>{kn.disclaimer}</p>

      <JsonLd
        data={graph(
          webPageNode({
            path: PATH,
            name: kn.h1,
            description: kn.description,
            inLanguage: 'kn-IN',
          }),
        )}
      />
    </article>
  );
}
