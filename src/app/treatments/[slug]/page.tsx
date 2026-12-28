import type { Metadata } from 'next';
import { redirect, notFound } from 'next/navigation';
import { treatments, treatmentsBySlug, categoryToSlug } from '@/lib/treatments';
import { meta, jsonLd, breadcrumbs } from '@/lib/metadata';
import { site } from '@/lib/site';
import { BookingBand, Crumbs, TreatmentList } from '@/components/brand/Sections';

type PillarConfig = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  categories: string[];
  featuredSlugs: string[];
};

const PILLARS: Record<string, PillarConfig> = {
  'aesthetic-dermatology': {
    slug: 'aesthetic-dermatology',
    title: 'Aesthetic Dermatology in Bengaluru',
    seoTitle: 'Aesthetic Dermatology in Bengaluru | Medicare Skin',
    description:
      'Explore dermatologist-led aesthetic dermatology consultations including laser hair reduction, chemical peels, microneedling, and skin tone care in South Bengaluru.',
    eyebrow: 'Aesthetic dermatology',
    categories: ['Laser', 'Aesthetics'],
    featuredSlugs: ['laser-hair-reduction', 'chemical-peels', 'microneedling', 'hydrafacial'],
  },
  'clinical-dermatology': {
    slug: 'clinical-dermatology',
    title: 'Clinical Dermatology in Bengaluru',
    seoTitle: 'Clinical Dermatology in Bengaluru | Medicare Skin',
    description:
      'Evidence-based diagnosis and medical management of acne, melasma, eczema, psoriasis, vitiligo, and skin infections by Dr. Sujay M (MBBS, DDVL).',
    eyebrow: 'Clinical dermatology',
    categories: ['Skin', 'Medical Dermatology'],
    featuredSlugs: ['acne-treatment', 'pigmentation-treatment', 'eczema', 'psoriasis', 'vitiligo'],
  },
  'cosmetic-procedures': {
    slug: 'cosmetic-procedures',
    title: 'Cosmetic Procedures in Bengaluru',
    seoTitle: 'Cosmetic Procedures in Bengaluru | Medicare Skin',
    description:
      'Dermatologist-evaluated procedural options for acne scars, skin remodeling, and pigment concerns with individualized risk assessment and aftercare.',
    eyebrow: 'Cosmetic procedures',
    categories: ['Skin', 'Aesthetics', 'Laser'],
    featuredSlugs: ['acne-scar-treatment', 'microneedling', 'q-switched-laser', 'chemical-peels'],
  },
  hair: {
    slug: 'hair',
    title: 'Hair and Scalp Care in Bengaluru',
    seoTitle: 'Hair and Scalp Care in Bengaluru | Medicare Skin',
    description:
      'Diagnosis-first assessment of hair thinning, pattern hair loss, telogen effluvium, dandruff, and PRP/GFC therapy options in South Bengaluru.',
    eyebrow: 'Hair & scalp care',
    categories: ['Hair'],
    featuredSlugs: ['hair-loss-treatment', 'prp-gfc', 'dandruff-scalp'],
  },
};

export function generateStaticParams() {
  const params: { slug: string }[] = Object.keys(PILLARS).map((slug) => ({ slug }));
  for (const t of treatments) {
    params.push({ slug: t.slug });
    if (t.aliases) {
      for (const a of t.aliases) {
        params.push({ slug: a });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = PILLARS[slug];
  if (!pillar) return {};
  return meta(pillar.seoTitle, pillar.description, `/treatments/${pillar.slug}/`, true);
}

export default async function FlatTreatmentRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = PILLARS[slug];

  if (pillar) {
    const matched = treatments.filter(
      (t) => t.available && (pillar.featuredSlugs.includes(t.slug) || pillar.categories.includes(t.category))
    );
    const parts = [
      { label: 'Home', href: '/' },
      { label: 'Treatments', href: '/treatments/' },
      { label: pillar.title, href: `/treatments/${pillar.slug}/` },
    ];
    const schema = [
      {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        headline: pillar.title,
        description: pillar.description,
        url: `${site.url}/treatments/${pillar.slug}/`,
        reviewedBy: {
          '@type': 'Physician',
          name: 'Dr. Sujay M',
          medicalSpecialty: 'Dermatologist',
          honorificPrefix: 'Dr.',
        },
        lastReviewed: '2026-12-08',
      },
      breadcrumbs(parts.map((p) => ({ name: p.label, path: p.href }))),
    ];

    return (
      <div className="ms">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
        <div className="ms-container">
          <Crumbs trail={parts.slice(1, -1)} current={pillar.title} />
          <header className="ms-page-hero">
            <p className="ms-eyebrow">{pillar.eyebrow}</p>
            <h1>{pillar.title}</h1>
            <p className="ms-lead">{pillar.description}</p>
          </header>
          <section className="ms-treatment-group" aria-labelledby="pillar-list">
            <header>
              <h2 id="pillar-list">Treatments</h2>
              <p>
                Clinically reviewed by Dr. Sujay M (MBBS, DDVL). Treatment suitability, recovery and costs require individual clinical assessment.
              </p>
            </header>
            <TreatmentList items={matched} />
          </section>
        </div>
        <BookingBand />
      </div>
    );
  }

  const t = treatmentsBySlug[slug];
  if (!t) notFound();
  const catSlug = categoryToSlug(t.category);
  redirect(`/treatments/${catSlug}/${t.slug}/`);
}
