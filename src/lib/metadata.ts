import type { Metadata } from 'next';
import { indexingEnabled, site } from './site';

export function meta(title: string, description: string, path: string, approved = true): Metadata {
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
  description: `Consultant Dermatologist & Dermatosurgeon with ${site.qualification} qualifications and 18+ years of clinical practice in South Bengaluru`,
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
  image: `${site.url}/images/clinic_location_facade.jpg`,
  telephone: site.phoneE164,
  email: site.email,
  priceRange: '₹₹',
  medicalSpecialty: 'https://schema.org/Dermatologic',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jyothi Kendriya Vidyalaya Back Gate, 2nd Main, 2nd Cross, Jyothi Layout, near Yelachenahalli Metro Station, Kanakapura Main Road',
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
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:30',
      closes: '13:30'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '17:30',
      closes: '20:30'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '10:30',
      closes: '13:00'
    }
  ],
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
