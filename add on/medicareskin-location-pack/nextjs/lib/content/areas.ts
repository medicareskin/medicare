/**
 * New area pages. First batch: Konanakunte, Uttarahalli and Kumaraswamy Layout.
 * Second batch (location pack): Padmanabhanagar, Vasanthapura, Talaghattapura,
 * Anjanapura, Bannerghatta Road, Basavanagudi and BTM Layout.
 * The site footer already names all three as nearby areas, yet only
 * Yelachenahalli, Kanakapura Road, JP Nagar, Banashankari and Jayanagar have
 * pages.
 *
 * Rules that keep area pages honest (the five live pages already follow them):
 *  - The first paragraph says there is one clinic and no branch in this area.
 *  - Each page carries directions that are true only for that area.
 *  - No page pretends to an address the clinic does not occupy.
 *  - Stop at the real catchment: fifteen areas at most. Beyond it these
 *    become doorway pages, which Google's spam policies name. The rest of
 *    the city is served by lib/content/routes.ts, not by more area pages.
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
  // ── Second batch (location pack). All switched off in the registry. ──────
  {
    path: '/locations/padmanabhanagar/',
    areaName: 'Padmanabhanagar',
    title: 'Dermatologist near Padmanabhanagar',
    h1: 'Dermatologist near Padmanabhanagar, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Padmanabhanagar at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Padmanabhanagar.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Padmanabhanagar?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
      },
      ...sharedFaqs('Padmanabhanagar'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Padmanabhanagar that the clinic recommends, and the travel time off-peak.',
      'The nearest metro station for Padmanabhanagar patients (Banashankari is two stops north of Yelachenahalli) and whether patients use it.',
      'Localities patients come from to name on the page, for example Chikkalasandra or Kadirenahalli, if true.',
    ],
  },
  {
    path: '/locations/vasanthapura/',
    areaName: 'Vasanthapura',
    title: 'Dermatologist near Vasanthapura, Bengaluru',
    h1: 'Dermatologist near Vasanthapura and Subramanyapura, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Vasanthapura and Subramanyapura at its clinic near Yelachenahalli Metro. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Vasanthapura.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Vasanthapura?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
      },
      ...sharedFaqs('Vasanthapura'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Vasanthapura and from Subramanyapura to the clinic, and the travel time off-peak.',
      'The nearest metro station for these patients, if any use the metro.',
      'Whether enough patients come from Subramanyapura to name it in the heading. If not, remove it from the H1 and description.',
    ],
  },
  {
    path: '/locations/talaghattapura/',
    areaName: 'Talaghattapura',
    title: 'Dermatologist near Talaghattapura',
    h1: 'Dermatologist near Talaghattapura and Vajarahalli, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic is four Green Line stops from Thalaghattapura, near Yelachenahalli Metro on Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Talaghattapura. From Thalaghattapura Metro it is four stops north on the Green Line.`,
    metro: 
      'Board the Green Line at Thalaghattapura towards Madavara and get off at Yelachenahalli, the fourth stop. From Vajarahalli it is the third stop, and from Doddakallasandra the second. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Talaghattapura?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, four Green Line stops north of Thalaghattapura.',
      },
      ...sharedFaqs('Talaghattapura'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Check the stop counts on the Namma Metro map: Thalaghattapura 4, Vajarahalli 3, Doddakallasandra 2.',
      'Road directions along Kanakapura Main Road from Talaghattapura, with the turn into Jyothi Layout, and the travel time.',
      'Localities patients come from to name on the page.',
    ],
  },
  {
    path: '/locations/anjanapura/',
    areaName: 'Anjanapura',
    title: 'Dermatologist near Anjanapura, Bengaluru',
    h1: 'Dermatologist near Anjanapura, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Anjanapura at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Anjanapura.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Anjanapura?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
      },
      ...sharedFaqs('Anjanapura'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Anjanapura to the clinic, and the travel time off-peak.',
      'Which metro station Anjanapura patients use (Silk Institute or Konanakunte Cross) and the stop count to Yelachenahalli.',
      'Localities patients come from to name on the page.',
    ],
  },
  {
    path: '/locations/bannerghatta-road/',
    areaName: 'Bannerghatta Road',
    title: 'Dermatologist near Bannerghatta Road',
    h1: 'Dermatologist for Arekere, Hulimavu and Bannerghatta Road, Bengaluru',
    description:
      'Medicare Skin & Cosmetic Clinic sees patients from Arekere, Hulimavu and Bannerghatta Road at its clinic near Yelachenahalli Metro. Directions and hours.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Bannerghatta Road.`,
    metro: null,
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Bannerghatta Road?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road. It is not on Bannerghatta Road.',
      },
      ...sharedFaqs('Bannerghatta Road'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'The road route from Arekere and from Hulimavu to the clinic, and the travel time off-peak.',
      'Has the Pink Line (Kalena Agrahara to Tavarekere) opened? If so, give the metro route via Jayadeva Hospital and RV Road, with stop counts.',
      'Whether patients really come from Bannerghatta Road. If few do, leave this page switched off.',
    ],
  },
  {
    path: '/locations/basavanagudi/',
    areaName: 'Basavanagudi',
    title: 'Dermatologist by Metro from Basavanagudi',
    h1: 'Dermatologist by metro from Basavanagudi: seven stops on the Green Line',
    description:
      'Medicare Skin & Cosmetic Clinic is seven Green Line stops from National College station, near Yelachenahalli Metro. Directions, hours and consultation fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in Basavanagudi. From National College Metro it is seven stops south on the Green Line.`,
    metro: 
      'Board the Green Line at National College towards Silk Institute and get off at Yelachenahalli, the seventh stop. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in Basavanagudi?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, seven Green Line stops south of National College.',
      },
      ...sharedFaqs('Basavanagudi'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Check the stop count from National College on the Namma Metro map.',
      'Usual journey time by metro from National College.',
      'Whether patients really come from Basavanagudi. If few do, leave this page switched off.',
    ],
  },
  {
    path: '/locations/btm-layout/',
    areaName: 'BTM Layout',
    title: 'Dermatologist by Metro from BTM Layout',
    h1: 'Dermatologist by metro from BTM Layout: one change at RV Road',
    description:
      'Medicare Skin & Cosmetic Clinic is reached from BTM Layout by the Yellow Line and Green Line, with one change at RV Road. Directions, hours and fee.',
    quickAnswer: `${clinic.legalName} has one clinic, ${where}. There is no branch in BTM Layout. By metro it is one change, at RV Road.`,
    metro: 
      'Take the Yellow Line from BTM Layout towards RV Road, three stops. Change there to the Green Line towards Silk Institute and get off at Yelachenahalli, the third stop. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    road: null,
    bus: null,
    travelTime: null,
    localities: [],
    faqs: [
      {
        question: 'Is there a Medicare Skin clinic in BTM Layout?',
        answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, reached from BTM Layout with one change of metro at RV Road.',
      },
      ...sharedFaqs('BTM Layout'),
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Check both stop counts on the Namma Metro map: BTM Layout to RV Road 3, RV Road to Yelachenahalli 3.',
      'The road route along the Outer Ring Road that the clinic recommends, and the travel time off-peak.',
      'Whether patients really come from BTM Layout. If few do, leave this page switched off.',
    ],
  },
];

export function areaFor(path: string): AreaContent | undefined {
  return areas.find((a) => a.path === path);
}
