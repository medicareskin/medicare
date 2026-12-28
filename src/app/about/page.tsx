import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { meta } from '@/lib/metadata';
import { brandClinic } from '@/lib/brand-clinic';
import { Glyph } from '@/components/brand/Art';
import { ClinicStatus, HoursTable } from '@/components/brand/ClinicWidgets';
import { BookingBand, Crumbs } from '@/components/brand/Sections';

export const metadata: Metadata = meta(
  'About Medicare Skin & Cosmetic Clinic | Dermatologist-Led Care South Bengaluru',
  'Learn about Medicare Skin & Cosmetic Clinic, a qualified dermatologist-led practice near Yelachenahalli Metro Station in South Bengaluru. Guided by Dr. Sujay M (MBBS, DDVL).',
  '/about/'
);

const PRINCIPLES = [
  { glyph: 'exam', title: 'Diagnosis-first consultation', text: 'We explain root causes, diagnostic differentials, and realistic timelines so you can make informed decisions about your skin and hair health.' },
  { glyph: 'plan', title: 'Informed medical consent', text: 'Transparent discussions about procedure benefits, potential risks, and aftercare expectations before any treatment commences.' },
  { glyph: 'review', title: 'Continuity of care', text: 'Personalized follow-ups, ongoing barrier support, and structured reviews conducted directly by the consulting dermatologist.' },
] as const;

export default function About() {
  const d = brandClinic.doctor;
  return (
    <div className="ms">
      <div className="ms-container">
        <Crumbs current="About the clinic" />
        <header className="ms-page-hero ms-page-hero--split">
          <div>
            <p className="ms-eyebrow">About the clinic</p>
            <h1>About Medicare Skin &amp; Cosmetic Clinic</h1>
            <p className="ms-lead">
              A dermatologist-led clinical practice serving South Bengaluru with evidence-based treatments for skin, hair, and aesthetic concerns.
            </p>
            <p>
              Founded with a commitment to clinical honesty and medical integrity, Medicare Skin Clinic prioritizes direct doctor diagnosis over commercial sales packages. Under the leadership of Dr. Sujay M (MBBS, DDVL), every patient receives an individualised assessment grounded in clinical dermatology.
            </p>
            <div className="ms-hero__actions">
              <a className="ms-btn ms-btn--primary" href="#book">Book a consultation</a>
              <Link className="ms-link-quiet" href="/doctors/dr-sujay-m/">Meet Dr. Sujay M</Link>
            </div>
          </div>
          <figure className="ms-page-hero__media">
            <div className="ms-arch">
              <Image src="/images/dr_sujay_m_official.jpg" alt="Dr. Sujay M, consultant dermatologist" fill sizes="(min-width: 900px) 320px, 100vw" />
            </div>
          </figure>
        </header>
      </div>

      <section className="ms-credentials ms-credentials--flush" aria-label="Credentials">
        <div className="ms-container">
          <dl className="ms-credentials__list">
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="degree" />Qualifications</dt><dd>{d.qualifications}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="college" />Trained at</dt><dd>{d.school}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="calendar" />Qualified in</dt><dd>{d.practisingSince}</dd></div>
            <div className="ms-credentials__item"><dt className="ms-eyebrow"><Glyph name="plan" />Karnataka Medical Council</dt><dd>Reg. No. {d.kmc}</dd></div>
          </dl>
        </div>
      </section>

      <section className="ms-section" aria-labelledby="principles-title">
        <div className="ms-container">
          <header className="ms-section-head">
            <p className="ms-eyebrow">How we work</p>
            <h2 id="principles-title">What guides our practice</h2>
          </header>
          <ul className="ms-principles">
            {PRINCIPLES.map((p) => (
              <li key={p.title}>
                <span className="ms-tile"><Glyph name={p.glyph} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ms-section ms-tone-sand" aria-labelledby="visit-title">
        <div className="ms-container ms-visit">
          <div>
            <p className="ms-eyebrow">Visiting the clinic</p>
            <h2 id="visit-title">Serving patients across South Bengaluru</h2>
            <p>
              Located just off Kanakapura Main Road, about 2 minutes&rsquo; walk from Yelachenahalli Metro Station (Green Line), Medicare Skin Clinic is easily accessible from JP Nagar, Banashankari, Jayanagar, and Konanakunte.
            </p>
            <ul>
              <li>Private consultation suites for patient privacy</li>
              <li>Single-use needles and consumables for procedures</li>
            </ul>
            <Link className="ms-btn ms-btn--secondary" href="/contact/">Map and directions</Link>
          </div>
          <div>
            <h3>Consultation hours</h3>
            <ClinicStatus />
            <HoursTable />
          </div>
        </div>
      </section>
      <BookingBand />
    </div>
  );
}
