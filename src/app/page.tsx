import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { clinicEntity, physicianEntity, jsonLd, meta } from '@/lib/metadata';
import { brandClinic, finderGroups, hoursSummary, signatureTreatments, waHref } from '@/lib/brand-clinic';
import { guideFor, guideIsLive, guidePath } from '@/lib/content/guides';
import { guidePhoto } from '@/lib/content/guides/photos';
import { approvedFeeLabel } from '@/lib/pricing';
import { Icon, WhatsAppIcon } from '@/components/brand/Icon';
import { RevealOnScroll } from '@/components/brand/RevealOnScroll';
import { HeroSlides } from '@/components/brand/HeroSlides';
import { Glyph, type GlyphName } from '@/components/brand/Art';
import { ClinicStatus, HoursTable, MapPanel } from '@/components/brand/ClinicWidgets';
import { BookingBand, ConsultationFee, FaqList, faqSchema, type Faq } from '@/components/brand/Sections';

/*
 * Homepage, Website Kit v2 (brand edition), in the brand standard's order:
 * hero > credentials > find your treatment > signature treatments > doctor >
 * treatment plan > patient reviews (link) > visit > FAQ > booking band.
 * Two sections differ from the brand standard to meet the NMC guidelines (6 Oct 2026):
 * "Your treatment plan" replaces before/after photos, and the reviews section links to
 * Google instead of quoting testimonials. No ratings, patient counts or "best" claims.
 *
 * Photographs are illustrative (not patients, not results). Never a doctor's photograph in the hero.
 */
export const metadata: Metadata = meta(
  'Dermatologist in Yelachenahalli, Kanakapura Rd | Medicare Skin Clinic',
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

/* Pictograms for the sections below, keyed by the data in lib/brand-clinic.ts. */
const GROUP_GLYPH: Record<string, GlyphName> = { Face: 'face', Skin: 'skin', Body: 'body', Hair: 'hair' };
const TREATMENT_GLYPH: Record<string, GlyphName> = {
  'acne-scar': 'needles', 'laser-hair': 'laser', 'chemical-peel': 'peel', 'prp-hair': 'tube', 'hifu-rf': 'waves',
};

/* Photographs: illustrative, not of patients. */
type Photo = { src: string; at: string };   // `at` = focal point kept in view when the photo is cropped
const GROUP_PHOTO: Record<string, Photo> = {
  Face: { src: '/images/slide_acne_clear.jpg', at: '50% 22%' },
  Skin: { src: '/images/melasma_consultation_new.jpg', at: '50% 30%' },
  Body: { src: '/images/imageye___-_imgi_12_Laser-Hair-Removal.webp', at: '50% 38%' },
  Hair: { src: '/images/card_hair_fall.jpg', at: '50% 28%' },
};
const TREATMENT_PHOTO: Record<string, Photo> = {
  'acne-scar': { src: '/images/acne_scar_treatment_new.jpg', at: '50% 35%' },
  'laser-hair': { src: '/images/laser_arm_treatment.jpg', at: '50% 30%' },
  'chemical-peel': { src: '/images/medical_peel_glow.jpg', at: '50% 40%' },
  'prp-hair': { src: '/images/cat_hair_care.jpg', at: '50% 30%' },
  'hifu-rf': { src: '/images/glass_skin_radiance.jpg', at: '62% 30%' },
};

const HERO_SLIDES = [
  { src: '/images/hero_flagship_radiant_woman.jpg', label: 'Skin care', href: '/treatments/' },
  { src: '/images/slide_acne_new.jpg', label: 'Acne and acne scars', href: '/treatments/skin/acne-treatment/' },
  { src: '/images/slide_hair_new.jpg', label: 'Hair fall and thinning', href: '/treatments/hair/hair-loss-treatment/' },
  { src: '/images/slide_hydra_glow_new.jpg', label: 'Pigmentation and peels', href: '/treatments/skin/pigmentation-treatment/' },
  { src: '/images/slide_laser_new.jpg', label: 'Laser hair reduction', href: '/treatments/laser/laser-hair-reduction/' },
  { src: '/images/slide_peel_new.jpg', label: 'Chemical peels', href: '/treatments/skin/chemical-peels/' },
  { src: '/images/slide_hydrafacial_care.jpg', label: 'HydraFacial', href: '/treatments/aesthetics/hydrafacial/' },
];

const HOME_GUIDES = [
  'which-laser-is-safe-for-indian-skin', 'laser-toning-for-melasma', 'hair-fall-minoxidil-finasteride-prp',
  'eczema-psoriasis-or-fungal-infection', 'which-chemical-peel-for-which-problem', 'what-to-ask-before-laser-treatment',
];

/* Hero shortcuts: the first concern of each group, then the next from Face. */
const QUICK_CONCERNS = [...finderGroups.map((g) => g.items[0]), finderGroups[0].items[2]];

const STEPS: [GlyphName, string, string, string][] = [
  ['calendar', 'Book a consultation', 'Call, WhatsApp or use the form below. We call you back to confirm a time.', '/images/hero_skin_clinic_woman.jpg'],
  ['exam', 'Examination', 'Dr. Sujay examines your skin, hair or nails and explains what she finds. Bring the creams and medicines you use.', '/images/melasma_consultation_new.jpg'],
  ['plan', 'Your plan in writing', 'Number of sessions, cost per session, aftercare and your next visit. You decide whether and when to start.', '/images/glass_skin_radiance.jpg'],
  ['review', 'Treatment and review', 'Each session comes with aftercare advice, and your progress is reviewed before the next one.', '/images/hydrafacial_procedure.jpg'],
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
      <RevealOnScroll />

      {/* Hero. The arch holds an illustration until the clinic's photo shoot (kit G3);
          then a photograph of the clinic. Never a doctor's photograph here (NMC, 6 Oct 2026). */}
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
              <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><WhatsAppIcon /> WhatsApp</a>
            </div>
            <ClinicStatus />
            <nav className="ms-quick" aria-labelledby="quick-title">
              <p className="ms-eyebrow" id="quick-title">Often asked about</p>
              <ul className="ms-quick__list">
                {QUICK_CONCERNS.map((t) => (
                  <li key={t.href}><Link className="ms-chip" href={t.href}>{t.name}</Link></li>
                ))}
                <li><a className="ms-chip" href="#treatments">All concerns</a></li>
              </ul>
            </nav>
          </div>
          <figure className="ms-hero__media">
            <HeroSlides slides={HERO_SLIDES} />
          </figure>
        </div>
      </section>

      {/* Credentials strip: facts only, in place of a press strip. */}
      <section className="ms-credentials" aria-label="About the clinic">
        <div className="ms-container">
          <dl className="ms-credentials__list ms-reveal ms-stagger">
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="degree" />Qualifications</dt><dd>{d.qualifications}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="college" />Trained at</dt><dd>{d.school}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="calendar" />Qualified in</dt><dd>{d.practisingSince}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="metro" />Nearest metro</dt><dd>Yelachenahalli, 2&nbsp;minutes&rsquo; walk</dd></div>
          </dl>
        </div>
      </section>

      {/* Find your treatment: Face, Skin, Body, Hair. Every concern links to its own page. */}
      <section className="ms-section ms-tone-sand" id="treatments" aria-labelledby="treatments-title">
        <div className="ms-container">
          <header className="ms-section-head ms-reveal">
            <p className="ms-eyebrow">Find your treatment</p>
            <h2 id="treatments-title">What would you like help with?</h2>
            <p>Choose a concern to see how it is treated, how many sessions it usually takes and what to expect.</p>
          </header>
          <div className="ms-finder ms-reveal ms-stagger">
            {finderGroups.map((g) => (
              <div className="ms-finder__group" key={g.name}>
                <div className="ms-card-photo"><Image src={GROUP_PHOTO[g.name].src} style={{ objectPosition: GROUP_PHOTO[g.name].at }} alt="" fill sizes="(min-width: 1180px) 300px, (min-width: 700px) 50vw, 100vw" /></div>
                <div className="ms-finder__head">
                  <span className="ms-tile"><Glyph name={GROUP_GLYPH[g.name] ?? 'skin'} /></span>
                  <h3>{g.name}</h3>
                  <p className="ms-finder__count">{g.items.length} concerns</p>
                </div>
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
              </div>
            ))}
          </div>
          <p className="ms-finder__unsure">
            Not sure which applies? <a href="#book" data-concern="Not sure, general consultation">Book a general consultation</a>.
          </p>
        </div>
      </section>

      {/* Signature treatments 01-05: usual sessions, gap, downtime and fee (fees are
          allowed patient information under the NMC guidelines). */}
      <section className="ms-section" id="signature" aria-labelledby="signature-title">
        <div className="ms-container">
          <header className="ms-section-head ms-section-head--split ms-reveal">
            <div>
              <p className="ms-eyebrow">Signature treatments</p>
              <h2 id="signature-title">Five procedures, explained before you begin</h2>
              <p>Usual sessions, recovery time and fee per session for each procedure, so you can plan.</p>
            </div>
            <Link className="ms-btn ms-btn--secondary" href="/fees/">All fees and sessions</Link>
          </header>
          <ol className="ms-signature ms-reveal ms-stagger">
            {signatureTreatments.map((t) => (
              <li className="ms-signature__item" key={t.id}>
                <div className="ms-card-photo"><Image src={TREATMENT_PHOTO[t.id].src} style={{ objectPosition: TREATMENT_PHOTO[t.id].at }} alt="" fill sizes="(min-width: 700px) 50vw, 100vw" /></div>
                <div className="ms-signature__top"><span className="ms-tile"><Glyph name={TREATMENT_GLYPH[t.id] ?? 'skin'} /></span></div>
                <h3 className="ms-signature__name"><Link href={t.href}>{t.name}</Link></h3>
                <p className="ms-signature__desc">{t.desc}</p>
                <dl className="ms-signature__facts">
                  <div><dt className="ms-eyebrow">Sessions</dt><dd>{t.sessions}</dd></div>
                  <div><dt className="ms-eyebrow">Gap</dt><dd>{t.gap}</dd></div>
                  <div><dt className="ms-eyebrow">Downtime</dt><dd>{t.downtime}</dd></div>
                  <div><dt className="ms-eyebrow">Per session</dt><dd>{approvedFeeLabel(t.id) ?? 'Given after examination'}</dd></div>
                </dl>
                <p className="ms-signature__go" aria-hidden="true">View treatment <Icon name="arrow" /></p>
              </li>
            ))}
          </ol>
          <p className="ms-signature-more ms-muted">
            Usual ranges for planning, not a promise of results. Dr. Sujay confirms your plan and its cost after examining you.
          </p>
        </div>
      </section>

      {/* Meet the doctor: directory facts only. */}
      <section className="ms-section ms-tone-sand" id="doctor" aria-labelledby="doctor-title">
        <div className="ms-container ms-doctor">
          <figure className="ms-doctor__media ms-reveal">
            <div className="ms-arch"><Image src="/images/dr_sujay_m_official.jpg" alt={d.name} fill sizes="(min-width: 900px) 420px, 100vw" /></div>
          </figure>
          <div className="ms-doctor__text ms-reveal">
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
            <Link className="ms-btn ms-btn--secondary" href="/doctors/dr-sujay-m/">Read Dr. Sujay&rsquo;s full profile</Link>
          </div>
        </div>
      </section>

      {/* Your treatment plan: sits where the brand standard has before/after photos. */}
      <section className="ms-section" id="plan" aria-labelledby="plan-title">
        <div className="ms-container">
          <header className="ms-section-head ms-reveal">
            <p className="ms-eyebrow">Your treatment plan</p>
            <h2 id="plan-title">From first consultation to follow-up</h2>
          </header>
          <ol className="ms-steps ms-reveal ms-stagger">
            {STEPS.map(([glyph, t, p, photo], i) => (
              <li key={t}>
                <span className="ms-steps__mark"><Glyph name={glyph} /></span>
                <p className="ms-eyebrow" aria-hidden="true">Step {i + 1}</p>
                <h3>{t}</h3>
                <p>{p}</p>
                <div className="ms-steps__photo"><Image src={photo} alt="" fill sizes="(min-width: 1100px) 300px, 100vw" /></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Patient guides, so every guide is one step from the homepage. */}
      <section className="ms-section ms-tone-sand" id="guides" aria-labelledby="guides-title">
        <div className="ms-container">
          <header className="ms-section-head ms-section-head--split ms-reveal">
            <div>
              <p className="ms-eyebrow">Patient guides</p>
              <h2 id="guides-title">Read before you decide</h2>
              <p>Plain answers on lasers, peels, hair fall and skin conditions.</p>
            </div>
            <Link className="ms-btn ms-btn--secondary" href="/blog/">All patient guides</Link>
          </header>
          <ul className="ms-guides ms-reveal ms-stagger">
            {HOME_GUIDES.map((slug) => guideFor(slug)).filter((g) => g !== undefined).filter(guideIsLive).map((g) => (
              <li key={g.slug}>
                <Link href={guidePath(g)}>
                  <span className="ms-guides__photo"><Image src={guidePhoto(g.slug)} alt="" fill sizes="(min-width: 1100px) 420px, (min-width: 700px) 50vw, 100vw" /></span>
                  <strong>{g.label}</strong>
                  <span className="ms-guides__text">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Patient reviews: a link to Google, not quoted testimonials (NMC, 6 Oct 2026). */}
      <section className="ms-section ms-tone-mist" id="reviews" aria-labelledby="reviews-title">
        <div className="ms-container ms-reviews ms-reveal">
          <p className="ms-eyebrow">Patient reviews</p>
          <h2 id="reviews-title">Read patients&rsquo; reviews on Google</h2>
          <p>Patients review their visits on our Google Business Profile. You can read them there, and leave your own after a visit.</p>
          <a className="ms-btn ms-btn--secondary" href={brandClinic.links.googleReviews} target="_blank" rel="noopener noreferrer">Read reviews on Google</a>
        </div>
      </section>

      {/* Visiting the clinic: the walk from the metro, then the map. */}
      <section className="ms-section" id="visit" aria-labelledby="visit-title">
        <div className="ms-container ms-visit ms-reveal ms-stagger">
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
          <div>
            <ol className="ms-route" aria-label="From the metro to the clinic">
              <li><Glyph name="metro" /><strong>Yelachenahalli Metro</strong><span>Green Line</span></li>
              <li><Glyph name="walk" /><strong>About 2 minutes&rsquo; walk</strong><span>Near the back gate of Jyothi Kendriya Vidyalaya</span></li>
              <li><Glyph name="door" /><strong>The clinic</strong><span>{brandClinic.address.line1}</span></li>
            </ol>
            <MapPanel />
          </div>
        </div>
      </section>

      <section className="ms-section ms-tone-sand" id="faq" aria-labelledby="faq-title">
        <div className="ms-container ms-faq-grid ms-reveal">
          <header className="ms-section-head">
            <p className="ms-eyebrow">Questions</p>
            <h2 id="faq-title">Before your visit</h2>
            <p><Link href="/faqs/">More questions and answers</Link></p>
          </header>
          <FaqList items={FAQS} />
        </div>
      </section>

      <BookingBand />
    </div>
  );
}
