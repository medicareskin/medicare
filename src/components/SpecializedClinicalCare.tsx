'use client';

import { useState } from 'react';
import Link from 'next/link';

interface TreatmentCard {
  id: string;
  category: 'Skin' | 'Hair' | 'Laser & Aesthetics';
  badge: string;
  badgeBg: string;
  title: string;
  description: string;
  feature1: string;
  feature2: string;
  href: string;
  image: string;
}

const TREATMENTS_DATA: TreatmentCard[] = [
  {
    id: 'acne-scar',
    category: 'Skin',
    badge: 'Skin',
    badgeBg: '#C026D3',
    title: 'Acne Scar Treatment',
    description: 'Multi-modality approach combining subcision, Microneedling RF, and fractional resurfacing to smooth out rolling, boxcar, and ice-pick acne scars.',
    feature1: 'Subcision & Collagen Induction',
    feature2: 'Usually 3 to 6 sessions, 4 to 6 weeks apart',
    href: '/treatments/skin/acne-scar-treatment/',
    image: '/images/acne_scar_treatment_new.jpg'
  },
  {
    id: 'laser-hair',
    category: 'Laser & Aesthetics',
    badge: 'Laser',
    badgeBg: '#4F46E5',
    title: 'Laser Hair Removal',
    description: 'Long-term hair reduction for face and body. Most people need 6 to 8 sessions; settings are adjusted for your skin type.',
    feature1: 'Contact cooling during each pulse',
    feature2: 'Can also help with ingrown hairs',
    href: '/treatments/laser/laser-hair-reduction/',
    image: '/images/slide_laser_new.jpg'
  },
  {
    id: 'chemical-peels',
    category: 'Skin',
    badge: 'Skin',
    badgeBg: '#EA580C',
    title: 'Chemical Peels & Glow',
    description: 'Medical-grade dermatological peels tailored to treat hyperpigmentation, melasma, sun damage, and dull skin; the number of sessions depends on the peel and your skin.',
    feature1: 'Glycolic, Salicylic & Yellow peels',
    feature2: 'Evens skin tone & unclogs pores',
    href: '/treatments/aesthetics/chemical-peels/',
    image: '/images/slide_peel_new.jpg'
  },
  {
    id: 'botox-fillers',
    category: 'Laser & Aesthetics',
    badge: 'Anti-Aging',
    badgeBg: '#9333EA',
    title: 'Botox & Dermal Fillers',
    description: "Expert non-surgical facial sculpting to soften crow's feet, forehead furrows, and restore youthful volume to cheeks, lips, and smile lines.",
    feature1: 'Doses and risks explained before treatment',
    feature2: 'Done by Dr. Sujay M (MBBS, DDVL)',
    href: '/treatments/aesthetics/skin-tightening/',
    image: '/images/imageye___-_imgi_9_skin-tightening-01.webp'
  },
  {
    id: 'skin-tightening',
    category: 'Laser & Aesthetics',
    badge: 'Aesthetics',
    badgeBg: '#0284C7',
    title: 'Skin Tightening (HIFU / RF)',
    description: 'High-intensity focused ultrasound and radiofrequency technologies that activate deep collagen remodeling to firm loose skin and sharpen the jawline.',
    feature1: 'Tightens jowls, neck & cheeks',
    feature2: 'No cuts; mild redness or tenderness for a few days is common',
    href: '/treatments/aesthetics/skin-tightening/',
    image: '/images/slide_scar_model_new.jpg'
  },
  {
    id: 'vitiligo-surgery',
    category: 'Skin',
    badge: 'Clinical Dermatology',
    badgeBg: '#0D9488',
    title: 'Vitiligo Surgery & Therapy',
    description: 'Comprehensive medical therapy, targeted phototherapy, and specialized surgical punch grafting for stable vitiligo patches to restore natural skin pigmentation.',
    feature1: 'Punch grafting for stable patches',
    feature2: 'Evidence-based repigmentation plans',
    href: '/treatments/medical-dermatology/vitiligo/',
    image: '/images/imageye___-_imgi_21_Vitiligo.webp'
  },
  {
    id: 'hair-fall-prp',
    category: 'Hair',
    badge: 'Hair',
    badgeBg: '#D97706',
    title: 'Hair Fall & PRP Therapy',
    description: 'PRP can help some types of hair thinning. Dr. Sujay first finds the cause (with blood tests if needed) and tells you whether PRP suits you.',
    feature1: 'Own biological growth factors',
    feature2: 'Results, if any, take several months',
    href: '/treatments/hair/hair-loss-treatment/',
    image: '/images/slide_hair_new.jpg'
  },
  {
    id: 'dandruff-scalp',
    category: 'Hair',
    badge: 'Scalp Health',
    badgeBg: '#16A34A',
    title: 'Dandruff & Scalp Dermatitis',
    description: 'Clinical diagnostic identification of underlying seborrheic dermatitis, malassezia overgrowth, and targeted medicated scalp detoxification treatments.',
    feature1: 'Treats seborrhoeic dermatitis and scalp infections',
    feature2: 'A plan to keep flare-ups under control',
    href: '/treatments/hair/hair-loss-treatment/',
    image: '/images/card_hair_fall.jpg'
  },
  {
    id: 'premature-grey',
    category: 'Hair',
    badge: 'Root Nutrition',
    badgeBg: '#475569',
    title: 'Premature Grey & Brittle Hair',
    description: 'Checks for causes such as low vitamin B12 or thyroid problems. Grey hair usually cannot be reversed.',
    feature1: 'Dermoscopic hair strand analysis',
    feature2: 'Advice on hair care and nutrition',
    href: '/treatments/hair/prp-gfc/',
    image: '/images/slide_hair_radiant.jpg'
  },
  {
    id: 'pcos-facial-hair',
    category: 'Laser & Aesthetics',
    badge: 'Precision Care',
    badgeBg: '#BE185D',
    title: 'Unwanted Facial Hair (PCOS)',
    description: 'Specialized hormonal hirsutism and facial hair reduction using gentle facial diode lasers, targeting upper lip, chin and sideburns. Mild redness for a few hours is common; hormonal causes may also need a gynaecologist.',
    feature1: 'Laser settings for facial skin',
    feature2: 'Reduces hormonal coarse hair growth',
    href: '/treatments/laser/laser-hair-reduction/',
    image: '/images/slide_hydra_glow_new.jpg'
  },
  {
    id: 'fungal-bacterial',
    category: 'Skin',
    badge: 'Medical Dermatology',
    badgeBg: '#B91C1C',
    title: 'Fungal & Bacterial Infections',
    description: 'Diagnosis and a full course of treatment for ringworm, folliculitis and candida, with advice to stop them coming back.',
    feature1: 'Ringworm, folliculitis & candidiasis',
    feature2: 'Prevents chronic flare-ups',
    href: '/treatments/medical-dermatology/skin-allergies/',
    image: '/images/cat_medical_dermatology.jpg'
  },
  {
    id: 'eczema-dermatitis',
    category: 'Skin',
    badge: 'Relief & Restoration',
    badgeBg: '#2563EB',
    title: 'Eczema & Contact Dermatitis',
    description: 'Comprehensive barrier repair therapy, and anti-inflammatory treatment designed to soothe intense itching, redness, and dry, cracked skin.',
    feature1: 'Controls itching and flare-ups',
    feature2: 'Advice on avoiding triggers',
    href: '/treatments/medical-dermatology/eczema/',
    image: '/images/card_acne_pimples.jpg'
  }
];

export function SpecializedClinicalCare() {
  const [activeTab, setActiveTab] = useState<'All' | 'Skin' | 'Hair' | 'Laser & Aesthetics'>('All');

  const filtered = activeTab === 'All'
    ? TREATMENTS_DATA
    : TREATMENTS_DATA.filter((t) => t.category === activeTab);

  return (
    <section className="specialized-care-section" id="specialized-care">
      <div className="container">
        {/* Section Head */}
        <div className="section-head center">
          <span className="eyebrow-pill">SPECIALIZED CLINICAL CARE</span>
          <h2 className="section-title">
            Advanced Treatments for Radiant Skin &amp; Healthy Hair
          </h2>
          <p className="hero-lede center-block">
            From stubborn acne scars and unwanted hair reduction to hair fall reversal and non-surgical facial rejuvenation, Dr. Sujay M crafts science-backed clinical protocols that yield real results.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="specialized-care-tabs" role="tablist" aria-label="Filter treatments by category">
          {(['All', 'Skin', 'Hair', 'Laser & Aesthetics'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`care-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'All' ? 'All Treatments' : tab === 'Skin' ? 'Skin Treatments' : tab === 'Hair' ? 'Hair Treatments' : 'Laser & Aesthetics'}
            </button>
          ))}
        </div>

        {/* 12 Treatments Grid */}
        <div className="specialized-treatments-grid">
          {filtered.map((item) => (
            <article className="specialized-card" key={item.id}>
              {/* Thumbnail */}
              <div className="specialized-card-img-box">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="specialized-card-img"
                />
              </div>

              {/* Card Body */}
              <div className="specialized-card-body">
                <h3 className="specialized-card-title">{item.title}</h3>
                <p className="specialized-card-desc">{item.description}</p>

                {/* Clinical Highlights */}
                <div className="specialized-card-features">
                  <div className="feature-bullet">
                    <span className="bullet-check">✓</span>
                    <span>{item.feature1}</span>
                  </div>
                  <div className="feature-bullet">
                    <span className="bullet-check">✓</span>
                    <span>{item.feature2}</span>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="specialized-card-footer">
                  <Link href={item.href} className="btn-book-treatment">
                    <span>Book Treatment</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="center space-top">
          <Link href="/treatments/" className="btn outline">
            Explore All 25+ Clinical Dermatology Treatments →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default SpecializedClinicalCare;

