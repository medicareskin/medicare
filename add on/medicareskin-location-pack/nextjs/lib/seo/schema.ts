/**
 * JSON-LD builders. No dependencies.
 *
 * Rules these builders follow, and that edits should keep:
 *  1. Mark up only what the visitor can read on the page.
 *  2. No AggregateRating, Review or testimonial markup. Google does not show
 *     stars for ratings a business marks up about itself, and the NMC
 *     guideline of 6 Oct 2026 bars sharing patient reviews for promotion.
 *  3. One clinic, one doctor, one website node, each with a stable @id that
 *     every page refers to. Area pages never declare a second business.
 *  4. Unknown facts (null in lib/clinic.ts) are omitted, not guessed.
 *
 * Before merging: check whether the site already emits JSON-LD
 * (see CHECKS.md). If it does, merge field by field. Two competing
 * MedicalClinic nodes on one page are worse than one.
 */

import { SITE_URL, abs, clinic, doctor } from '../clinic';
import { bySection } from '../content/registry';

type Json = Record<string, unknown>;

export const IDS = {
  clinic: `${SITE_URL}/#clinic`,
  website: `${SITE_URL}/#website`,
  doctor: `${abs(doctor.profilePath)}#person`,
} as const;

/** Drops null, undefined, empty strings and empty arrays so unknowns never reach the page. */
function clean<T extends Json>(node: T): T {
  const out: Json = {};
  for (const [key, value] of Object.entries(node)) {
    if (value === null || value === undefined || value === '') continue;
    if (Array.isArray(value) && value.length === 0) continue;
    out[key] = value;
  }
  return out as T;
}

export function graph(...nodes: Json[]): Json {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

// ── Site-wide nodes ────────────────────────────────────────────────────────

export function clinicNode(): Json {
  const a = clinic.address;
  return clean({
    '@type': 'MedicalClinic',
    '@id': IDS.clinic,
    name: clinic.legalName,
    alternateName: [clinic.shortName, clinic.nameKannada],
    description: clinic.description,
    url: clinic.url,
    telephone: clinic.phoneE164,
    email: clinic.email,
    image: abs(clinic.imagePath),
    logo: clinic.logoPath ? abs(clinic.logoPath) : null,
    foundingDate: clinic.foundingYear ? String(clinic.foundingYear) : null,
    medicalSpecialty: 'https://schema.org/Dermatology',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinic.geo.latitude,
      longitude: clinic.geo.longitude,
    },
    hasMap: clinic.mapsUrl,
    openingHoursSpecification: clinic.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    priceRange: `Consultation ₹${clinic.consultationFeeINR}`,
    currenciesAccepted: 'INR',
    paymentAccepted: clinic.paymentAccepted.join(', '),
    availableLanguage: clinic.languages.map((l) => l.name),
    areaServed: clinic.areasServed.map((name) => ({
      '@type': 'Place',
      name: `${name}, Bengaluru`,
    })),
    makesOffer: {
      '@type': 'Offer',
      name: 'Dermatology consultation',
      price: String(clinic.consultationFeeINR),
      priceCurrency: 'INR',
      url: abs('/fees/'),
    },
    availableService: bySection('treatment')
      .filter((t) => t.kind === 'procedure')
      .map((t) => ({ '@type': 'MedicalProcedure', name: t.label, url: abs(t.path) })),
    knowsAbout: bySection('treatment')
      .filter((t) => t.kind === 'condition')
      .map((t) => t.label),
    employee: { '@id': IDS.doctor },
    sameAs: clinic.sameAs,
  });
}

export function doctorNode(): Json {
  const reg = doctor.registration;
  return clean({
    '@type': 'Person',
    '@id': IDS.doctor,
    name: doctor.name,
    honorificPrefix: doctor.honorificPrefix,
    givenName: doctor.givenName,
    familyName: doctor.familyName,
    jobTitle: doctor.jobTitle,
    url: abs(doctor.profilePath),
    image: doctor.imagePath ? abs(doctor.imagePath) : null,
    worksFor: { '@id': IDS.clinic },
    knowsLanguage: clinic.languages.map((l) => l.code),
    knowsAbout: ['Dermatology', ...doctor.mainAreas],
    hasCredential: doctor.qualifications.map((q) =>
      clean({
        '@type': 'EducationalOccupationalCredential',
        name: q.longName ? `${q.name} (${q.longName})` : q.name,
        credentialCategory: 'degree',
        dateCreated: q.year ? String(q.year) : null,
        recognizedBy: { '@type': 'CollegeOrUniversity', name: q.institution },
      }),
    ),
    alumniOf: [...new Set(doctor.qualifications.map((q) => q.institution))].map((name) => ({
      '@type': 'CollegeOrUniversity',
      name,
    })),
    identifier: {
      '@type': 'PropertyValue',
      propertyID: `${reg.council} registration number`,
      value: reg.number,
    },
    memberOf: doctor.memberships.map((name) => ({ '@type': 'Organization', name })),
    sameAs: doctor.sameAs,
  });
}

export function websiteNode(): Json {
  return {
    '@type': 'WebSite',
    '@id': IDS.website,
    url: SITE_URL,
    name: clinic.legalName,
    alternateName: clinic.shortName,
    inLanguage: 'en-IN',
    publisher: { '@id': IDS.clinic },
  };
}

/** Put this once in the root layout. Every page then inherits clinic, doctor and website. */
export function siteGraph(): Json {
  return graph(clinicNode(), doctorNode(), websiteNode());
}

// ── Page-level nodes ───────────────────────────────────────────────────────

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbNode(pagePath: string, crumbs: Crumb[]): Json {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(pagePath)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export interface Faq {
  question: string;
  /** Plain text. Must be the same words shown on the page. */
  answer: string;
}

export function faqNode(pagePath: string, faqs: Faq[]): Json {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(pagePath)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export interface PageInput {
  path: string;
  name: string;
  description: string;
  /** ISO date the content last changed */
  dateModified?: string;
  /** ISO date the doctor last reviewed it. Shown on the page. */
  lastReviewed?: string;
  inLanguage?: string;
  type?: 'WebPage' | 'MedicalWebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'ProfilePage';
  hasBreadcrumb?: boolean;
}

export function webPageNode(p: PageInput): Json {
  const medical = p.type === 'MedicalWebPage';
  return clean({
    '@type': p.type ?? 'WebPage',
    '@id': `${abs(p.path)}#webpage`,
    url: abs(p.path),
    name: p.name,
    description: p.description,
    inLanguage: p.inLanguage ?? 'en-IN',
    isPartOf: { '@id': IDS.website },
    about: { '@id': IDS.clinic },
    dateModified: p.dateModified,
    lastReviewed: p.lastReviewed,
    reviewedBy: p.lastReviewed ? { '@id': IDS.doctor } : null,
    audience: medical ? { '@type': 'Patient' } : null,
    specialty: medical ? 'https://schema.org/Dermatology' : null,
    breadcrumb: p.hasBreadcrumb ? { '@id': `${abs(p.path)}#breadcrumb` } : null,
  });
}

// ── Ready-made graphs per page type ────────────────────────────────────────

export interface TreatmentInput {
  path: string;
  /** Page name without the brand suffix */
  name: string;
  description: string;
  kind: 'procedure' | 'condition';
  lastReviewed: string;
  crumbs: Crumb[];
  faqs?: Faq[];
  /** Procedures only, and only if these words are on the page. */
  howPerformed?: string;
  preparation?: string;
  followup?: string;
  /** Conditions only: plain names of treatments discussed on the page. */
  possibleTreatments?: string[];
  alternateNames?: string[];
}

export function treatmentGraph(t: TreatmentInput): Json {
  const topicId = `${abs(t.path)}#topic`;
  const topic =
    t.kind === 'procedure'
      ? clean({
          '@type': 'MedicalProcedure',
          '@id': topicId,
          name: t.name,
          alternateName: t.alternateNames,
          description: t.description,
          url: abs(t.path),
          howPerformed: t.howPerformed,
          preparation: t.preparation,
          followup: t.followup,
          relevantSpecialty: 'https://schema.org/Dermatology',
        })
      : clean({
          '@type': 'MedicalCondition',
          '@id': topicId,
          name: t.name,
          alternateName: t.alternateNames,
          description: t.description,
          url: abs(t.path),
          possibleTreatment: (t.possibleTreatments ?? []).map((name) => ({
            '@type': 'MedicalTherapy',
            name,
          })),
          relevantSpecialty: 'https://schema.org/Dermatology',
        });

  const page = {
    ...webPageNode({
      path: t.path,
      name: t.name,
      description: t.description,
      type: 'MedicalWebPage',
      dateModified: t.lastReviewed,
      lastReviewed: t.lastReviewed,
      hasBreadcrumb: true,
    }),
    // A MedicalWebPage is "about" its medical topic; the clinic is the publisher.
    about: { '@id': topicId },
    publisher: { '@id': IDS.clinic },
    mainEntity: { '@id': topicId },
  };

  const nodes: Json[] = [page, topic, breadcrumbNode(t.path, t.crumbs)];
  if (t.faqs?.length) nodes.push(faqNode(t.path, t.faqs));
  return graph(...nodes);
}

export interface GuideInput {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  lastReviewed?: string;
  imagePath?: string;
  faqs?: Faq[];
  /**
   * Who wrote the words. 'doctor' (the default) when the doctor wrote or
   * substantially rewrote the guide. 'clinic' when it was drafted by someone
   * else, or with an AI tool, and the doctor reviewed it: the doctor is then
   * named as reviewer, not as author.
   */
  author?: 'doctor' | 'clinic';
  /** The references listed on the page. */
  citations?: { label: string; url: string }[];
  /** Short name for the last breadcrumb. Defaults to the headline. */
  crumbName?: string;
}

export function guideGraph(g: GuideInput): Json {
  const articleId = `${abs(g.path)}#article`;
  const article = clean({
    '@type': 'BlogPosting',
    '@id': articleId,
    headline: g.headline,
    description: g.description,
    datePublished: g.datePublished,
    dateModified: g.dateModified,
    inLanguage: 'en-IN',
    image: g.imagePath ? abs(g.imagePath) : null,
    author: { '@id': g.author === 'clinic' ? IDS.clinic : IDS.doctor },
    publisher: { '@id': IDS.clinic },
    mainEntityOfPage: { '@id': `${abs(g.path)}#webpage` },
    citation: (g.citations ?? []).map((c) => ({
      '@type': 'CreativeWork',
      name: c.label,
      url: c.url,
    })),
  });
  const page = clean({
    ...webPageNode({
      path: g.path,
      name: g.headline,
      description: g.description,
      type: 'MedicalWebPage',
      dateModified: g.dateModified,
      lastReviewed: g.lastReviewed,
      hasBreadcrumb: true,
    }),
    // A guide is about its medical topic, not about the clinic.
    about: null,
    publisher: { '@id': IDS.clinic },
    mainEntity: { '@id': articleId },
  });
  const nodes: Json[] = [
    page,
    article,
    breadcrumbNode(g.path, [
      { name: 'Home', path: '/' },
      { name: 'Patient guides', path: '/blog/' },
      { name: g.crumbName ?? g.headline, path: g.path },
    ]),
  ];
  if (g.faqs?.length) nodes.push(faqNode(g.path, g.faqs));
  return graph(...nodes);
}

export interface AreaInput {
  path: string;
  areaName: string;
  name: string;
  description: string;
  dateModified: string;
  faqs?: Faq[];
}

/**
 * Area pages describe how to reach the one clinic. They point at the clinic
 * node and never create a business at an address the clinic does not occupy.
 */
export function areaGraph(a: AreaInput): Json {
  const nodes: Json[] = [
    {
      ...webPageNode({
        path: a.path,
        name: a.name,
        description: a.description,
        dateModified: a.dateModified,
        hasBreadcrumb: true,
      }),
      mentions: { '@type': 'Place', name: `${a.areaName}, Bengaluru` },
    },
    breadcrumbNode(a.path, [
      { name: 'Home', path: '/' },
      { name: 'Directions and hours', path: '/contact/' },
      { name: a.areaName, path: a.path },
    ]),
  ];
  if (a.faqs?.length) nodes.push(faqNode(a.path, a.faqs));
  return graph(...nodes);
}

/** Doctor profile page. */
export function doctorPageGraph(description: string, dateModified: string): Json {
  return graph(
    {
      ...webPageNode({
        path: doctor.profilePath,
        name: `${doctor.name}, ${doctor.qualifications.map((q) => q.name).join(', ')}`,
        description,
        type: 'ProfilePage',
        dateModified,
        hasBreadcrumb: true,
      }),
      mainEntity: { '@id': IDS.doctor },
    },
    breadcrumbNode(doctor.profilePath, [
      { name: 'Home', path: '/' },
      { name: doctor.name, path: doctor.profilePath },
    ]),
  );
}

/** FAQ page, contact page and other simple pages. */
export function simplePageGraph(p: PageInput, crumbs: Crumb[], faqs?: Faq[]): Json {
  const nodes: Json[] = [
    webPageNode({ ...p, hasBreadcrumb: true }),
    breadcrumbNode(p.path, crumbs),
  ];
  if (faqs?.length) nodes.push(faqNode(p.path, faqs));
  return graph(...nodes);
}
