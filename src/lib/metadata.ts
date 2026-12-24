import type { Metadata } from 'next';
import { indexingEnabled, site } from './site';
import { brandClinic, DAY_LONG } from './brand-clinic';
import { approvedFeeLabel } from './pricing';

/** Schema hours, grouped by identical opening times, from the one hours table. */
const openingHoursSpecification = Object.entries(
  Object.entries(brandClinic.hours).reduce<Record<string, string[]>>((acc, [day, slots]) => {
    slots.forEach(([opens, closes]) => { (acc[`${opens}-${closes}`] ||= []).push(DAY_LONG[Number(day)]); });
    return acc;
  }, {})
).map(([key, dayOfWeek]) => {
  const [opens, closes] = key.split('-');
  return { '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes };
});
const consultationFee = approvedFeeLabel('consultation');

/** Search results cut descriptions near 160 characters: end on a whole sentence, else a whole word. */
export function clipDescription(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  // A sentence end, but never the full stop of an abbreviation such as "Dr." or "No.".
  const ends = [...cut.matchAll(/(?<!\b(?:Dr|Mr|Mrs|Ms|No|Rd|St|vs|approx))\. /g)];
  const sentence = ends.length ? ends[ends.length - 1].index : -1;
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:(]+$/, '')}…`;
}

/** "23 December 2026" from an ISO date, so the visible date always matches the machine-readable one. */
export const longDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function meta(title: string, rawDescription: string, path: string, approved = true): Metadata {
  const description = clipDescription(rawDescription);
  const index = indexingEnabled() && approved;
  const canonicalUrl = `${site.url}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonicalUrl,
      siteName: site.name,
      locale: 'en_IN'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    },
    robots: {
      index,
      follow: index
    }
  };
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const physicianEntity = {
  '@type': 'Physician',
  '@id': `${site.url}/doctors/dr-sujay-m/#doctor`,
  name: site.doctor,
  honorificPrefix: 'Dr.',
  description: `Consultant Dermatologist with ${site.qualification} qualifications and 18+ years of clinical practice in South Bengaluru`,
  medicalSpecialty: 'https://schema.org/Dermatologic',
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'MBBS', credentialCategory: 'Degree' },
    { '@type': 'EducationalOccupationalCredential', name: 'DDVL', credentialCategory: 'Degree' },
    { '@type': 'EducationalOccupationalCredential', name: 'Karnataka Medical Council Registration 63284', credentialCategory: 'MedicalRegistration' }
  ],
  sameAs: [
    'https://www.practo.com/bangalore/doctor/dr-sujay-m-dermatologist-cosmetologist?practice_id=776524&specialization=Dermatologist'
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bangalore Medical College and Research Institute' },
  knowsLanguage: [...brandClinic.languages],
  worksFor: { '@id': `${site.url}/#clinic` }
};

export const clinicEntity = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  '@id': `${site.url}/#clinic`,
  name: site.name,
  alternateName: ['Medicare Skin Clinic', 'ಮೆಡಿಕೇರ್ ಚರ್ಮ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ ಕ್ಲಿನಿಕ್'],
  description: 'Dermatology clinic in Yelachenahalli, Kanakapura Main Road, Bengaluru, run by Dr. Sujay M (MBBS, DDVL). Diagnosis and treatment of skin, hair and nail conditions, and dermatologist-led cosmetic procedures.',
  url: site.url,
  logo: `${site.url}/brand/logo-512.png`,
  isAcceptingNewPatients: true,
  currenciesAccepted: 'INR',
  image: `${site.url}/brand/logo-512.png`,
  telephone: site.phoneE164,
  email: site.email,
  priceRange: consultationFee ? `Consultation ${consultationFee}` : '₹₹',
  paymentAccepted: 'Cash, Credit Card, Debit Card, UPI (Google Pay)',
  knowsLanguage: [...brandClinic.languages],
  amenityFeature: { '@type': 'LocationFeatureSpecification', name: 'Parking', value: true },
  medicalSpecialty: 'https://schema.org/Dermatologic',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.streetAddress,
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560078',
    addressCountry: 'IN'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.8943407,
    longitude: 77.5712319
  },
  areaServed: [
    'Yelachenahalli',
    'Kanakapura Road',
    'JP Nagar',
    'Jayanagar',
    'Banashankari',
    'Kumaraswamy Layout',
    'Padmanabhanagar',
    'BTM Layout',
    'Konanakunte',
    'South Bengaluru'
  ],
  hasMap: site.mapsDirectUrl,
  sameAs: [
    site.googleReviewsUrl,
    site.instagramUrl,
    'https://www.practo.com/Bangalore/clinic/medicare-skin-cosmetic-clinic-jp-nagar-1-phase-1'
  ],
  openingHoursSpecification,
  knowsAbout: [
    'Clinical Dermatology',
    'Acne Scar Treatment',
    'MNRF Radiofrequency',
    'Subcision',
    'Melasma & Pigmentation Management',
    'Q-Switched Nd:YAG Laser',
    'HydraFacial Vortex Infusion',
    'Chemical Peels',
    'Laser Hair Reduction',
    'Growth Factor Therapy (GFT)',
    'PRP Hair Treatment',
    'Dermatology in South Bengaluru'
  ],
  employee: { '@id': `${site.url}/doctors/dr-sujay-m/#doctor` },
  // Website Kit v2 schema-site-graph.json: services linked to their own pages.
  availableService: [
    ['MedicalTherapy', 'Skin allergy and itching treatment', '/treatments/medical-dermatology/skin-allergies/'],
    ['MedicalTherapy', 'Acne treatment', '/treatments/skin/acne-treatment/'],
    ['MedicalProcedure', 'Acne scar treatment', '/treatments/skin/acne-scar-treatment/'],
    ['MedicalTherapy', 'Pigmentation and melasma treatment', '/treatments/skin/pigmentation-treatment/'],
    ['MedicalTherapy', 'Hair fall treatment, including PRP', '/treatments/hair/hair-loss-treatment/'],
    ['MedicalProcedure', 'Laser hair reduction', '/treatments/laser/laser-hair-reduction/'],
    ['MedicalTherapy', 'Fungal infection treatment', '/treatments/medical-dermatology/fungal-infections/'],
    ['MedicalTherapy', 'Dandruff and scalp treatment', '/treatments/hair/dandruff-scalp/'],
    ['MedicalTherapy', 'Vitiligo treatment', '/treatments/medical-dermatology/vitiligo/'],
    ['MedicalTherapy', 'Eczema and dermatitis treatment', '/treatments/medical-dermatology/eczema/'],
    ['MedicalProcedure', 'Chemical peels', '/treatments/skin/chemical-peels/'],
  ].map(([type, name, path]) => ({ '@type': type, name, url: `${site.url}${path}` }))
};

export function breadcrumbs(parts: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: parts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      item: `${site.url}${p.path}`
    }))
  };
}
