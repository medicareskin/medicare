import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { breadcrumbs, jsonLd, meta, physicianEntity } from '@/lib/metadata';
import { brandClinic, finderGroups, hoursSummary, waHref } from '@/lib/brand-clinic';
import { Icon } from '@/components/brand/Icon';
import { ClinicStatus, HoursTable } from '@/components/brand/ClinicWidgets';
import { BookingBand, Crumbs, FaqList, faqSchema, type Faq } from '@/components/brand/Sections';

/*
 * Doctor profile (Website Kit v2 page-doctor-profile.html). Directory-style facts only:
 * qualifications, registration, training, hours. No superlatives or patient counts.
 *
 * PORTRAIT (kit decision G4): the NMC guidelines (6 Oct 2026) bar a doctor's photograph
 * used for self-advertisement. Dr. Sujay decides whether a plain identification
 * portrait appears on this page only. To show it, set SHOW_PORTRAIT to true; it then
 * also goes back into the Physician schema as "image".
 */
const SHOW_PORTRAIT = false;
const PORTRAIT = '/images/dr_sujay_m_official.jpg';

export const metadata: Metadata = meta(
  'Dr. Sujay M, Dermatologist in Yelachenahalli | Medicare',
  'Dr. Sujay M (MBBS, DDVL, Bangalore Medical College), dermatologist in Yelachenahalli, Kanakapura Road. Qualifications, registration, hours and booking.',
  '/doctors/dr-sujay-m/'
);

const FAQS: Faq[] = [
  {
    q: 'How do I book an appointment with Dr. Sujay?',
    a: <>Call or WhatsApp <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>, or use the form on this page. We call you back to confirm a time.</>,
    text: `Call or WhatsApp ${site.phoneDisplay}, or use the form on this page. We call you back to confirm a time.`,
  },
  {
    q: 'Can Dr. Sujay diagnose a problem over WhatsApp?',
    a: <>WhatsApp is for booking and general questions. A new skin, hair or nail problem needs an examination in the clinic before it can be diagnosed or treated.</>,
    text: 'WhatsApp is for booking and general questions. A new skin, hair or nail problem needs an examination in the clinic before it can be diagnosed or treated.',
  },
  {
    q: 'Are consultations available on Sunday?',
    a: <>No. Dr. Sujay consults {hoursSummary[0].days}, {hoursSummary[0].time}. The clinic is closed on Sundays.</>,
    text: `No. Dr. Sujay consults ${hoursSummary[0].days}, ${hoursSummary[0].time}. The clinic is closed on Sundays.`,
  },
];

export default function DoctorPage() {
  const d = brandClinic.doctor;
  const url = `${site.url}/doctors/dr-sujay-m/`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...physicianEntity, url, ...(SHOW_PORTRAIT ? { image: `${site.url}${PORTRAIT}` } : {}) },
      { '@type': 'ProfilePage', '@id': `${url}#webpage`, url, name: `${d.name}, ${d.qualifications}`, mainEntity: { '@id': physicianEntity['@id'] }, inLanguage: 'en-IN' },
      faqSchema(FAQS, url),
    ],
  };

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: d.name, path: '/doctors/dr-sujay-m/' }])) }} />
      <div className="ms-container">
        <Crumbs current={d.name} />
        <header className="ms-page-hero ms-page-hero--split">
          <div>
            <p className="ms-eyebrow">Consultant dermatologist</p>
            <h1>{d.name}, {d.qualifications}</h1>
            <p className="ms-lead">
              Dermatologist at {brandClinic.name} in Yelachenahalli, Kanakapura Road. Trained in dermatology at {d.school} and qualified in {d.practisingSince}.
            </p>
            <div className="ms-hero__actions" data-hide-fab>
              <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
              <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
              <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><Icon name="chat" /> WhatsApp</a>
            </div>
            <ClinicStatus />
          </div>
          <figure className="ms-page-hero__media">
            {SHOW_PORTRAIT ? (
              <div className="ms-arch"><img src={PORTRAIT} width={840} height={1050} alt={d.name} /></div>
            ) : (
              <div className="ms-arch ms-arch--placeholder" role="img" aria-label="Photograph of the consultation room (coming soon)" />
            )}
          </figure>
        </header>
      </div>

      <div className="ms-container ms-two-col">
        <article className="ms-prose">
          <h2>Qualifications and registration</h2>
          <dl className="ms-glance">
            <div><dt>MBBS</dt><dd>Bangalore Medical College and Research Institute, {d.practisingSince}</dd></div>
            <div><dt>DDVL</dt><dd>Diploma in Dermatology, Venereology and Leprosy, {d.school}</dd></div>
            {d.kmc ? <div><dt>Registration</dt><dd>Karnataka Medical Council, Reg. No. {d.kmc}</dd></div> : null}
            <div><dt>Practises at</dt><dd>{brandClinic.name}, Yelachenahalli, Kanakapura Main Road</dd></div>
            <div><dt>Languages</dt><dd>{brandClinic.languages.join(', ')}</dd></div>
          </dl>

          <h2>What Dr. Sujay treats</h2>
          <p>Conditions of the skin, hair and nails, and dermatologist-led cosmetic procedures. Each link explains the treatment and the usual number of sessions.</p>
          <div className="ms-areas">
            {finderGroups.map((g) => (
              <div key={g.name}>
                <h3>{g.name}</h3>
                <ul className="ms-related">
                  {g.items.map((t) => (
                    <li key={t.href}><Link href={t.href}>{t.name} <Icon name="chevron" /></Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2>How a consultation works</h2>
          <p>
            Dr. Sujay examines you and explains what she finds. If you need treatment, you get the plan in writing: the number of sessions, the cost per session and the aftercare. You decide whether and when to start.
          </p>

          <h2>Consultation hours</h2>
          <HoursTable />

          <h2 id="faq">Questions</h2>
          <FaqList items={FAQS} />
        </article>

        <aside aria-label="About this page">
          <div className="ms-reviewed">
            <p className="ms-eyebrow">Registration</p>
            <p><strong>{d.name}</strong>, {d.qualifications}{d.kmc ? <><br />Karnataka Medical Council Reg. No. {d.kmc}</> : null}</p>
          </div>
          <div className="ms-side-cta">
            <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
            <a className="ms-btn ms-btn--secondary" href={waHref()} rel="noopener"><Icon name="chat" /> Ask on WhatsApp</a>
          </div>
          <p className="ms-eyebrow">Related</p>
          <ul className="ms-related">
            <li><Link href="/fees/">Fees and sessions <Icon name="chevron" /></Link></li>
            <li><Link href="/contact/">Directions and hours <Icon name="chevron" /></Link></li>
            <li><Link href="/treatments/">All treatments <Icon name="chevron" /></Link></li>
            <li><Link href="/editorial-policy/">How our medical pages are reviewed <Icon name="chevron" /></Link></li>
          </ul>
        </aside>
      </div>

      <BookingBand />
    </div>
  );
}
