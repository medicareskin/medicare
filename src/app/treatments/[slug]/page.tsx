import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { treatments, treatmentsBySlug, categoryToSlug, treatmentPath } from '@/lib/treatments';
import { meta, jsonLd, breadcrumbs } from '@/lib/metadata';
import { site } from '@/lib/site';
import { Breadcrumbs, CTA } from '@/components/Elements';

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
    eyebrow: 'AESTHETIC DERMATOLOGY · SOUTH BENGALURU',
    categories: ['Laser', 'Aesthetics'],
    featuredSlugs: ['laser-hair-reduction', 'chemical-peels', 'microneedling', 'hydrafacial'],
  },
  'clinical-dermatology': {
    slug: 'clinical-dermatology',
    title: 'Clinical Dermatology in Bengaluru',
    seoTitle: 'Clinical Dermatology in Bengaluru | Medicare Skin',
    description:
      'Evidence-based diagnosis and medical management of acne, melasma, eczema, psoriasis, vitiligo, and skin infections by Dr. (Mrs.) Sujay M (MBBS, DDVL).',
    eyebrow: 'CLINICAL DERMATOLOGY · SOUTH BENGALURU',
    categories: ['Skin', 'Medical Dermatology'],
    featuredSlugs: ['acne-treatment', 'pigmentation-treatment', 'eczema', 'psoriasis', 'vitiligo'],
  },
  'cosmetic-procedures': {
    slug: 'cosmetic-procedures',
    title: 'Cosmetic Procedures in Bengaluru',
    seoTitle: 'Cosmetic Procedures in Bengaluru | Medicare Skin',
    description:
      'Dermatologist-evaluated procedural options for acne scars, skin remodeling, and pigment concerns with individualized risk assessment and aftercare.',
    eyebrow: 'COSMETIC PROCEDURES · SOUTH BENGALURU',
    categories: ['Skin', 'Aesthetics', 'Laser'],
    featuredSlugs: ['acne-scar-treatment', 'microneedling', 'q-switched-laser', 'chemical-peels'],
  },
  hair: {
    slug: 'hair',
    title: 'Hair and Scalp Care in Bengaluru',
    seoTitle: 'Hair and Scalp Care in Bengaluru | Medicare Skin',
    description:
      'Diagnosis-first assessment of hair thinning, pattern hair loss, telogen effluvium, dandruff, and PRP/GFC therapy options in South Bengaluru.',
    eyebrow: 'HAIR & SCALP CARE · SOUTH BENGALURU',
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
          name: 'Dr. (Mrs.) Sujay M',
          medicalSpecialty: 'Dermatologist',
          honorificPrefix: 'Dr.',
        },
        lastReviewed: '2026-12-08',
      },
      breadcrumbs(parts.map((p) => ({ name: p.label, path: p.href }))),
    ];

    return (
      <div className="container section">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
        <Breadcrumbs items={parts} />
        <header style={{ maxWidth: '780px', marginBottom: '2rem' }}>
          <span className="eyebrow-pill">{pillar.eyebrow}</span>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', margin: '0.75rem 0' }}>
            {pillar.title}
          </h1>
          <p className="hero-lede" style={{ color: 'var(--muted)' }}>
            {pillar.description}
          </p>
          <p className="micro muted" style={{ marginTop: '0.75rem' }}>
            Clinically reviewed by Dr. (Mrs.) Sujay M (MBBS, DDVL) · Treatment suitability, recovery and costs require individual clinical assessment.
          </p>
        </header>

        <div className="cards three" style={{ marginBottom: '2.5rem' }}>
          {matched.map((t) => (
            <article key={t.slug} className="card" style={{ padding: '1.5rem' }}>
              <span className="eyebrow-pill">{t.category}</span>
              <h2 style={{ fontSize: '1.25rem', margin: '0.6rem 0' }}>{t.title}</h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', marginBottom: '1rem' }}>
                {t.summary}
              </p>
              <Link className="btn outline" href={treatmentPath(t)}>
                Read clinical guide →
              </Link>
            </article>
          ))}
        </div>

        <CTA />
      </div>
    );
  }

  const t = treatmentsBySlug[slug];
  if (!t) notFound();
  const catSlug = categoryToSlug(t.category);
  redirect(`/treatments/${catSlug}/${t.slug}/`);
}
