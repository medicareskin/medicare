import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { clinicEntity, physicianEntity, jsonLd, meta } from '@/lib/metadata';
import { brandClinic, finderGroups, hoursSummary, signatureTreatments, waHref } from '@/lib/brand-clinic';
import { approvedFeeLabel } from '@/lib/pricing';
import { Icon } from '@/components/brand/Icon';
import { ClinicStatus, HoursTable, MapOnDemand } from '@/components/brand/ClinicWidgets';
import { BookingBand, ConsultationFee, FaqList, faqSchema, type Faq } from '@/components/brand/Sections';

/*
 * Homepage, Website Kit v2 (brand edition), in the brand standard's order:
 * hero > credentials > find your treatment > signature treatments > doctor >
 * treatment plan > patient reviews (link) > visit > FAQ > booking band.
 * Two sections differ from the brand standard to meet the NMC guidelines (6 Oct 2026):
 * "Your treatment plan" replaces before/after photos, and the reviews section links to
 * Google instead of quoting testimonials. No ratings, patient counts or "best" claims.
 */
export const metadata: Metadata = meta(
  'Dermatologist in Yelachenahalli, Kanakapura Rd | Medicare',
  'Skin, hair and nail treatment by Dr. Sujay M (MBBS, DDVL), near Yelachenahalli Metro, Kanakapura Road, Bengaluru. Call or WhatsApp +91 92428 55707.',
  '/'
);

const consultationFee = approvedFeeLabel('consultation');
const feeText = consultationFee ? `The consultation fee is ${consultationFee}. ` : '';
const payText = `You can pay by ${brandClinic.payment.slice(0, -1).join(', ')} or ${brandClinic.payment.at(-1)}.`;

const FAQS: Faq[] = [
  {
    q: 'Do I need an appointment?',
    a: <>Booking means you won&rsquo;t wait long. Walk-ins are seen when Dr. Sujay has a free slot. Call or WhatsApp <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>.</>,
    text: `Booking means you won't wait long. Walk-ins are seen when Dr. Sujay has a free slot. Call or WhatsApp ${site.phoneDisplay}.`,
  },
  {
    q: 'How much does a consultation cost?',
    a: <><ConsultationFee /> If you need a procedure, you get the number of sessions and the total cost before anything is done. {payText} <Link href="/fees/">Fees and sessions</Link></>,
    text: `${feeText}If you need a procedure, you get the number of sessions and the total cost before anything is done. ${payText}`,
  },
  {
    q: 'Are you open on Sundays?',
    a: <>No. The clinic is open {hoursSummary[0].days}, {hoursSummary[0].time}, and is closed on Sundays.</>,
    text: `No. The clinic is open ${hoursSummary[0].days}, ${hoursSummary[0].time}, and is closed on Sundays.`,
  },
  {
    q: 'How do I reach the clinic by metro?',
    a: <>Get off at Yelachenahalli station on the Green Line. The clinic is near the back gate of Jyothi Kendriya Vidyalaya, about 2 minutes&rsquo; walk. <a href={brandClinic.map.placeUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>.</>,
    text: "Get off at Yelachenahalli station on the Green Line. The clinic is near the back gate of Jyothi Kendriya Vidyalaya, about 2 minutes' walk.",
  },
  {
    q: 'Which languages can I speak at the clinic?',
    a: <>{brandClinic.languages.join(', ')}.</>,
    text: `${brandClinic.languages.join(', ')}.`,
  },
  {
    q: 'Can I ask a question on WhatsApp?',
    a: <>Yes, for booking and general questions. To diagnose a problem or prescribe medicine, Dr. Sujay needs to examine you, so please book a consultation.</>,
    text: 'Yes, for booking and general questions. To diagnose a problem or prescribe medicine, Dr. Sujay needs to examine you, so please book a consultation.',
  },
  {
    q: 'What should I bring?',
    a: <>The creams, soaps and medicines you use (or photos of their labels), and any old prescriptions or lab reports.</>,
    text: 'The creams, soaps and medicines you use (or photos of their labels), and any old prescriptions or lab reports.',
  },
];

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      clinicEntity,
      physicianEntity,
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: 'en-IN', publisher: { '@id': `${site.url}/#clinic` } },
      faqSchema(FAQS, `${site.url}/`),
    ],
  };
  const d = brandClinic.doctor;

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />

      {/* Hero. The arch holds a photograph of the clinic once the photo shoot is done
          (kit G3). Never a doctor's photograph here (NMC, 6 Oct 2026). */}
      <section className="ms-hero" aria-labelledby="hero-title">
        <div className="ms-container ms-hero__grid">
          <div className="ms-hero__text">
            <p className="ms-eyebrow">Skin, hair &amp; aesthetic clinic</p>
            <h1 className="ms-hero__title" id="hero-title">
              Doctor-led dermatology. Naturally <em>refined</em> results.
              <span className="ms-hero__place">Dermatologist in Yelachenahalli, Kanakapura Road, Bengaluru</span>
            </h1>
            <p className="ms-lead ms-hero__lead">
              Skin, hair and nail care, and cosmetic procedures, by {d.name}, {d.qualifications}. Every treatment begins with a consultation and a plan in writing.
            </p>
            <div className="ms-hero__actions" data-hide-fab>
              <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
              <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
              <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><Icon name="chat" /> WhatsApp</a>
            </div>
            <ClinicStatus />
          </div>
          <figure className="ms-hero__media">
            <div className="ms-arch ms-arch--placeholder" role="img" aria-label="Photograph of the clinic (coming soon)" />
          </figure>
        </div>
      </section>

      {/* Credentials strip: facts only, in place of a press strip. */}
      <section className="ms-credentials" aria-label="About the clinic">
        <div className="ms-container">
          <dl className="ms-credentials__list">
            <div className="ms-credentials__item"><dt className="ms-eyebrow">Qualifications</dt><dd>{d.qualifications}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow">Trained at</dt><dd>{d.school}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow">Qualified in</dt><dd>{d.practisingSince}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow">Nearest metro</dt><dd>Yelachenahalli, 2&nbsp;minutes&rsquo; walk</dd></div>
          </dl>
        </div>
      </section>

      {/* Find your treatment: Face, Skin, Body, Hair. Every concern links to its own page. */}
      <section className="ms-section ms-tone-sand" id="treatments" aria-labelledby="treatments-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Find your treatment</p>
            <h2 id="treatments-title">What would you like help with?</h2>
            <p>Choose a concern to see how it is treated, how many sessions it usually takes and what to expect.</p>
          </header>
          <div className="ms-finder">
            {finderGroups.map((g, gi) => (
              <div className="ms-finder__group" key={g.name}>
                <h3>{g.name}</h3>
                <ul className="ms-finder__list">
                  {g.items.map((t) => (
                    <li key={t.href}>
                      <Link className="ms-finder__item" href={t.href}>
                        <span className="ms-finder__name">{t.name}</span>
                        <span className="ms-finder__desc">{t.desc}</span>
                        <Icon name="chevron" className="ms-finder__go" />
                      </Link>
                    </li>
                  ))}
                </ul>
                {gi === finderGroups.length - 1 && (
                  <p className="ms-finder__unsure">
                    Not sure which applies? <a href="#book" data-concern="Not sure, general consultation">Book a general consultation</a>.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature treatments 01-05: usual sessions, gap, downtime and fee (fees are
          allowed patient information under the NMC guidelines). */}
      <section className="ms-section" id="signature" aria-labelledby="signature-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Signature treatments</p>
            <h2 id="signature-title">Five procedures, explained before you begin</h2>
            <p>Usual sessions, recovery time and fee per session for each procedure, so you can plan.</p>
          </header>
          <ol className="ms-signature">
            {signatureTreatments.map((t) => (
              <li className="ms-signature__item" key={t.id}>
                <h3 className="ms-signature__name"><Link href={t.href}>{t.name}</Link></h3>
                <p className="ms-signature__desc">{t.desc}</p>
                <dl className="ms-signature__facts">
                  <div><dt className="ms-eyebrow">Sessions</dt><dd>{t.sessions}</dd></div>
                  <div><dt className="ms-eyebrow">Gap</dt><dd>{t.gap}</dd></div>
                  <div><dt className="ms-eyebrow">Downtime</dt><dd>{t.downtime}</dd></div>
                  <div><dt className="ms-eyebrow">Per session</dt><dd>{approvedFeeLabel(t.id) ?? 'Given after examination'}</dd></div>
                </dl>
                <Icon name="chevron" className="ms-signature__go" />
              </li>
            ))}
          </ol>
          <p className="ms-signature-more ms-muted">
            Usual ranges for planning, not a promise of results. Dr. Sujay confirms your plan and its cost after examining you. <Link href="/fees/">All fees and sessions</Link>
          </p>
        </div>
      </section>

      {/* Meet the doctor: directory facts only. */}
      <section className="ms-section ms-tone-sand" id="doctor" aria-labelledby="doctor-title">
        <div className="ms-container ms-doctor">
          <figure className="ms-doctor__media">
            <div className="ms-arch ms-arch--placeholder" role="img" aria-label="Photograph of the consultation room (coming soon)" />
          </figure>
          <div className="ms-doctor__text">
            <p className="ms-eyebrow">Meet the doctor</p>
            <h2 id="doctor-title">{d.name}</h2>
            <p className="ms-doctor__role">Consultant dermatologist</p>
            <p>Dr. Sujay trained in dermatology at {d.school} and qualified in {d.practisingSince}.</p>
            <dl className="ms-facts">
              <dt>Qualifications</dt>
              <dd>MBBS; DDVL (Diploma in Dermatology, Venereology and Leprosy), {d.school}</dd>
              {d.kmc ? (<><dt>Registration</dt><dd>Karnataka Medical Council, Reg. No. {d.kmc}</dd></>) : null}
              <dt>Main areas</dt>
              <dd>Acne and scars, pigmentation and melasma, hair fall, skin allergies and eczema, laser hair reduction</dd>
              <dt>Consultations</dt>
              <dd>{hoursSummary[0].days}, {hoursSummary[0].time}, at this clinic</dd>
              <dt>Languages</dt>
              <dd>{brandClinic.languages.join(', ')}</dd>
            </dl>
            <Link className="ms-link-icon ms-link-quiet" href="/doctors/dr-sujay-m/">Read Dr. Sujay&rsquo;s full profile</Link>
          </div>
        </div>
      </section>

      {/* Your treatment plan: sits where the brand standard has before/after photos. */}
      <section className="ms-section" id="plan" aria-labelledby="plan-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Your treatment plan</p>
            <h2 id="plan-title">From first consultation to follow-up</h2>
          </header>
          <ol className="ms-steps">
            {[
              ['Book a consultation', 'Call, WhatsApp or use the form below. We call you back to confirm a time.'],
              ['Examination', 'Dr. Sujay examines your skin, hair or nails and explains what she finds. Bring the creams and medicines you use.'],
              ['Your plan in writing', 'Number of sessions, cost per session, aftercare and your next visit. You decide whether and when to start.'],
              ['Treatment and review', 'Each session comes with aftercare advice, and your progress is reviewed before the next one.'],
            ].map(([t, p], i) => (
              <li key={t}>
                <p className="ms-eyebrow" aria-hidden="true">Step {i + 1}</p>
                <h3>{t}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Patient reviews: a link to Google, not quoted testimonials (NMC, 6 Oct 2026). */}
      <section className="ms-section ms-tone-mist" id="reviews" aria-labelledby="reviews-title">
        <div className="ms-container ms-reviews">
          <p className="ms-eyebrow">Patient reviews</p>
          <h2 id="reviews-title">Read patients&rsquo; reviews on Google</h2>
          <p>Patients review their visits on our Google Business Profile. You can read them there, and leave your own after a visit.</p>
          <a className="ms-btn ms-btn--secondary" href={brandClinic.links.googleReviews} target="_blank" rel="noopener noreferrer">Read reviews on Google</a>
        </div>
      </section>

      {/* Visiting the clinic + map on tap. */}
      <section className="ms-section" id="visit" aria-labelledby="visit-title">
        <div className="ms-container ms-visit">
          <div>
            <p className="ms-eyebrow">Visiting the clinic</p>
            <h2 id="visit-title">On Kanakapura Road, near Yelachenahalli Metro</h2>
            <address className="ms-address">
              <strong>{brandClinic.name}</strong><br />
              {brandClinic.address.line1}<br />
              {brandClinic.address.line2}<br />
              {brandClinic.address.city} {brandClinic.address.pin}
            </address>
            <p>{brandClinic.address.landmark}. {brandClinic.parking}.</p>
            <ClinicStatus />
            <HoursTable />
            <div className="ms-btn-row">
              <a className="ms-btn ms-btn--secondary" href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer"><Icon name="directions" /> Get directions</a>
              <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> {brandClinic.phoneDisplay}</a>
            </div>
          </div>
          <MapOnDemand />
        </div>
      </section>

      <section className="ms-section ms-tone-sand" id="faq" aria-labelledby="faq-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Questions</p>
            <h2 id="faq-title">Before your visit</h2>
          </header>
          <FaqList items={FAQS} />
          <p className="ms-finder__unsure"><Link href="/faqs/">More questions and answers</Link></p>
        </div>
      </section>

      <BookingBand />
    </div>
  );
}
