/**
 * Three new area pages: Konanakunte, Uttarahalli and Kumaraswamy Layout.
 * The site footer already names all three as nearby areas, yet only
 * Yelachenahalli, Kanakapura Road, JP Nagar, Banashankari and Jayanagar have
 * pages.
 *
 * Rules that keep area pages honest (the five live pages already follow them):
 *  - The first paragraph says there is one clinic and no branch in this area.
 *  - Each page carries directions that are true only for that area.
 *  - No page pretends to an address the clinic does not occupy.
 *  - Stop at about eight areas. Beyond the real catchment these become
 *    doorway pages, which Google's spam policies name.
 *
 * Only facts already published on medicareskin.com are filled in. Anything
 * `null` needs the clinic's own knowledge of the route; the template leaves
 * that block out until it is filled. Keep the page `live: false` in
 * lib/content/registry.ts until `confirm` is empty.
 */

import { clinic, hoursSummary } from '../clinic';
import type { Faq } from '../seo/schema';

export interface AreaContent {
  path: string;
  areaName: string;
  title: string;
  h1: string;
  description: string;
  /** Must state that there is no branch in this area. */
  quickAnswer: string;
  metro: string | null;
  road: string | null;
  bus: string | null;
  /** e.g. 'About 10 minutes by road outside peak hours'. CONFIRM. */
  travelTime: string | null;
  /** Localities within this area that patients come from. CONFIRM. */
  localities: string[];
  faqs: Faq[];
  lastReviewed: string;
  confirm: string[];
}

const where = 'in Jyothi Layout, Yelachenahalli, about 2 minutes’ walk from Yelachenahalli Metro';

const sharedFaqs = (areaName: string): Faq[] => [
  {
    question: `What are the clinic's hours for patients from ${areaName}?`,
    answer: `${hoursSummary()}. The clinic is closed on Sunday.`,
  },
  {
    question: 'How much is a consultation?',
    answer: `₹${clinic.consultationFeeINR}. Procedures and medicines are charged separately, and you are given the cost in writing first.`,
  },
];

export const areas: AreaContent[] = [
  {
    path: '/locations/konanakunte/',
    areaName: 'Konanakunte',
    title: 'Dermatologist near Konanakunte, Bengaluru',
    h1: 'Dermatologist near Konanakunte, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic is one metro stop from Konanakunte Cross, near Yelachenahalli Metro. Directions, hours and consultation fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Konanakunte. From Konanakunte Cross Metro it is one stop north on the Green Line.`,
    metro:
      'Board the Green Line at Konanakunte Cross towards the city and get off at the next station, Yelachenahalli. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Konanakunte?',
        answer:
          'No. The only clinic is in Jyothi Layout, Yelachenahalli, one Green Line stop north of Konanakunte Cross.',
      },
      ...sharedFaqs('Konanakunte'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Road directions from Konanakunte Cross to the clinic, with the turn into Jyothi Layout.',
      'Travel time by road, off-peak.',
      'BMTC bus routes that stop near the clinic, if patients use them.',
      'Localities patients come from (for example Vasanthapura, Chunchaghatta) to list on the page.',
      'Parking: the site says "ample parking"; say where.',
    ],
  },
  {
    path: '/locations/uttarahalli/',
    areaName: 'Uttarahalli',
    title: 'Dermatologist near Uttarahalli, Bengaluru',
    h1: 'Dermatologist near Uttarahalli, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Uttarahalli at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Uttarahalli.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Uttarahalli?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
      },
      ...sharedFaqs('Uttarahalli'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Uttarahalli that the clinic recommends, and the travel time.',
      'Whether a metro or bus connection is practical, and which.',
      'Localities patients come from to list on the page.',
    ],
  },
  {
    path: '/locations/kumaraswamy-layout/',
    areaName: 'Kumaraswamy Layout',
    title: 'Dermatologist near Kumaraswamy Layout',
    h1: 'Dermatologist near Kumaraswamy Layout, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Kumaraswamy Layout at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Kumaraswamy Layout.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Kumaraswamy Layout?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
      },
      ...sharedFaqs('Kumaraswamy Layout'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Kumaraswamy Layout that the clinic recommends, and the travel time.',
      'Whether a metro or bus connection is practical, and which.',
      'Localities patients come from (1st Stage, 2nd Stage) to list on the page.',
    ],
  },
];

export function areaFor(path: string): AreaContent | undefined {
  return areas.find((a) => a.path === path);
}
