/**
 * "How to reach us" pages for the rest of Bengaluru.
 *
 * Why these exist instead of a page per locality: the clinic has one address.
 * A patient in Whitefield or Yelahanka is not helped by a page that says
 * "dermatologist in Whitefield"; that page would be untrue, and Google's spam
 * policies class pages aimed at many places that all lead to one destination
 * as doorway abuse (see LOCATIONS.md). What does help that patient is how to
 * get here: which metro line, where to change, which road. Two pages do that
 * for the whole city.
 *
 * Metro facts were checked against published network descriptions on
 * 29 Dec 2026 (Green Line Madavara to Silk Institute; interchange with the
 * Purple Line at Majestic and with the Yellow Line at RV Road). Stop counts
 * and every road route are from general knowledge of the city and MUST be
 * confirmed by someone who makes the journey. Each page is hidden in
 * production until its `confirm` list is empty.
 */

import type { Faq, GuideSection } from './guides/types';

export interface RouteContent {
  path: string;
  label: string;
  title: string;
  h1: string;
  description: string;
  quickAnswer: string;
  sections: GuideSection[];
  faqs: Faq[];
  lastReviewed: string;
  confirm: string[];
}

const oneClinic: Faq = {
  question: 'Is there a Medicare Skin clinic in other parts of Bengaluru?',
  answer: 'No. There is one clinic, in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
};

export const routes: RouteContent[] = [
  {
    path: '/locations/by-metro/',
    label: 'By Namma Metro',
    title: 'How to Reach Us by Namma Metro',
    h1: 'Reaching Medicare Skin Clinic by Namma Metro',
    description:
      'The clinic is about 2 minutes on foot from Yelachenahalli station on the Green Line. Where to change from the Purple and Yellow Lines, and stop counts.',
    quickAnswer:
      'The clinic is about 2 minutes on foot from Yelachenahalli station on the Green Line, which runs between Madavara and Silk Institute. From the Purple Line, change at Majestic. From the Yellow Line, change at RV Road. There is one clinic, and no branch elsewhere in Bengaluru.',
    sections: [
      {
        heading: 'Which train to take',
        table: {
          caption: 'Metro routes to Yelachenahalli from each part of Bengaluru',
          columns: ['Coming from', 'Line to take', 'Change at', 'Then'],
          rows: [
            ['North and north-west: Nagasandra, Dasarahalli, Peenya, Yeshwanthpur, Rajajinagar', 'Green Line', 'No change', 'Stay on towards Silk Institute'],
            ['City centre and south: Majestic, Chickpete, KR Market, Lalbagh, Jayanagar, Banashankari', 'Green Line', 'No change', 'Stay on towards Silk Institute'],
            ['South-west: Thalaghattapura, Vajarahalli, Konanakunte Cross', 'Green Line', 'No change', 'Stay on towards Madavara'],
            ['East: Whitefield, KR Puram, Indiranagar, MG Road', 'Purple Line', 'Majestic', 'Green Line towards Silk Institute'],
            ['West: Kengeri, Rajarajeshwari Nagar, Mysore Road, Vijayanagar', 'Purple Line', 'Majestic', 'Green Line towards Silk Institute'],
            ['South-east: Electronic City, Bommanahalli, Silk Board, BTM Layout', 'Yellow Line', 'RV Road', 'Green Line towards Silk Institute'],
          ],
          note: 'Lines and interchanges as of December 2026. Check the Namma Metro app for timings on the day.',
        },
      },
      {
        heading: 'Stops from common stations',
        table: {
          caption: 'Number of Green Line stops to Yelachenahalli',
          columns: ['From', 'Stops', 'Direction of travel'],
          rows: [
            ['JP Nagar', '1', 'Towards Silk Institute'],
            ['Banashankari', '2', 'Towards Silk Institute'],
            ['RV Road', '3', 'Towards Silk Institute'],
            ['Jayanagar', '4', 'Towards Silk Institute'],
            ['Lalbagh', '6', 'Towards Silk Institute'],
            ['National College', '7', 'Towards Silk Institute'],
            ['Majestic', '10', 'Towards Silk Institute'],
            ['Konanakunte Cross', '1', 'Towards Madavara'],
            ['Vajarahalli', '3', 'Towards Madavara'],
            ['Thalaghattapura', '4', 'Towards Madavara'],
            ['Silk Institute', '5', 'Towards Madavara'],
          ],
        },
      },
      {
        heading: 'From the station to the clinic',
        paragraphs: [
          'Leave Yelachenahalli station towards Jyothi Layout. The clinic is at 30/3, 2nd Main, 2nd Cross, near the back gate of Jyothi Kendriya Vidyalaya, about 2 minutes on foot.',
        ],
      },
      {
        heading: 'Before a long journey',
        bullets: [
          'Book a time first, so that you are not kept waiting after travelling across the city.',
          'If you are coming for a laser session or a peel, keep the treated area out of the sun on the way home. Carry an umbrella or a scarf.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which metro station is nearest to Medicare Skin Clinic?',
        answer:
          'Yelachenahalli, on the Green Line. The clinic is about 2 minutes on foot from the station, in Jyothi Layout.',
      },
      {
        question: 'Do I need to change trains from Whitefield or Indiranagar?',
        answer:
          'Yes, once. Take the Purple Line to Majestic and change to the Green Line towards Silk Institute. Yelachenahalli is the tenth stop from Majestic.',
      },
      {
        question: 'How do I come from Electronic City by metro?',
        answer:
          'Take the Yellow Line to RV Road and change to the Green Line towards Silk Institute. Yelachenahalli is the third stop from RV Road.',
      },
      {
        question: 'How do I come from Malleswaram, Rajajinagar or Peenya?',
        answer:
          'Take the Green Line towards Silk Institute. There is no change. Yelachenahalli is ten stops after Majestic.',
      },
      oneClinic,
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Which exit of Yelachenahalli station faces Jyothi Layout, and the walking route in two lines.',
      'Every stop count in the second table, checked on the Namma Metro map.',
      'Usual journey times from Majestic and from RV Road, to add to the page.',
      'Has the Pink Line (Kalena Agrahara to Tavarekere) opened? It was reported due in November 2026. If it is running, add the route from Bannerghatta Road via Jayadeva Hospital and RV Road.',
      'Is there parking at or near the station for patients who drive part of the way?',
    ],
  },
  {
    path: '/locations/by-road/',
    label: 'By road',
    title: 'How to Reach Us by Road and Where to Park',
    h1: 'Reaching Medicare Skin Clinic by road',
    description:
      'Directions by road to the clinic in Jyothi Layout, off Kanakapura Main Road at Yelachenahalli: from the Outer Ring Road, NICE Road and Bannerghatta Road.',
    quickAnswer:
      'The clinic is in Jyothi Layout, just off Kanakapura Main Road at Yelachenahalli, near the back gate of Jyothi Kendriya Vidyalaya. Kanakapura Road is reached from the Outer Ring Road at Sarakki, and from NICE Road further south. There is one clinic, and no branch elsewhere in Bengaluru.',
    sections: [
      {
        heading: 'Main routes',
        table: {
          caption: 'Road routes to the clinic from each side of Bengaluru',
          columns: ['Coming from', 'Main route'],
          rows: [
            ['Jayanagar, Banashankari and the city centre', 'Kanakapura Main Road southwards, past Sarakki, to Yelachenahalli'],
            ['JP Nagar, BTM Layout and Silk Board', 'Outer Ring Road westwards to Sarakki, then south on Kanakapura Main Road'],
            ['Vijayanagar, Nagarbhavi and Mysore Road', 'Outer Ring Road through Banashankari to Sarakki, then south on Kanakapura Main Road'],
            ['Kengeri and Rajarajeshwari Nagar', 'NICE Road to the Kanakapura Road exit, then north towards the city'],
            ['Electronic City and Hosur Road', 'NICE Road to the Kanakapura Road exit, then north towards the city'],
            ['Bannerghatta Road, Arekere and Hulimavu', 'Across JP Nagar to Kanakapura Main Road, then south'],
            ['Talaghattapura and the Kanakapura side', 'Kanakapura Main Road northwards, towards the city'],
          ],
          note: 'These are general routes. Follow live directions on the day.',
        },
      },
      {
        heading: 'Finding the clinic',
        paragraphs: [
          'The address is 30/3, 2nd Main, 2nd Cross, Jyothi Layout, Yelachenahalli. The nearest landmarks are Yelachenahalli Metro station and the back gate of Jyothi Kendriya Vidyalaya.',
        ],
      },
      {
        heading: 'Parking',
        paragraphs: [
          'The clinic says parking is available. Ask when you book where to leave a car or a two-wheeler.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which landmark should I give a cab or auto driver?',
        answer:
          'Yelachenahalli Metro station, then the back gate of Jyothi Kendriya Vidyalaya in Jyothi Layout.',
      },
      {
        question: 'Is parking available at the clinic?',
        answer: 'The clinic says parking is available. Ask when you book where to park.',
      },
      {
        question: 'Is the clinic on Kanakapura Main Road itself?',
        answer:
          'No. It is inside Jyothi Layout, just off Kanakapura Main Road at Yelachenahalli, on 2nd Main, 2nd Cross.',
      },
      oneClinic,
    ],
    lastReviewed: '2026-12-29',
    confirm: [
      'Every route in the table, checked by someone who drives it. They are written from general knowledge of the city.',
      'The turn off Kanakapura Main Road into Jyothi Layout, in one or two lines, from each direction.',
      'Parking: where patients park a car and a two-wheeler.',
      'Usual driving times off-peak from Banashankari, JP Nagar and the NICE Road exit.',
    ],
  },
];

/** Route pages the clinic has confirmed. */
export const publicRoutes = routes.filter((r) => r.confirm.length === 0);

export const routeFor = (path: string) => routes.find((r) => r.path === path)!;

/** The /locations/ hub. Switch on once the clinic is happy with the pages it lists. */
export const locationsHub = { path: '/locations/', label: 'Areas and directions', live: false };
