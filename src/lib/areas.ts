/**
 * Neighbourhood pages for areas the clinic serves. The clinic has ONE branch, in Jyothi Layout
 * near Yelachenahalli Metro. These pages help people in nearby areas find and reach it; they must
 * never say or imply that there is a branch in the area itself.
 *
 * Metro facts: Namma Metro Green Line, southbound order
 * Jayanagar -> Rashtreeya Vidyalaya Road -> Banashankari -> JP Nagar -> Yelachenahalli -> Konanakunte Cross.
 */

export type AreaFaq = { question: string; answer: string };

export type Area = {
  slug: string;
  name: string;
  /** Page <title> */
  title: string;
  description: string;
  /** Answer-first paragraph shown at the top of the page. */
  quickAnswer: string;
  byMetro?: string;
  byRoad?: string;
  /** Neighbourhoods or landmarks within this area, for the visible text. */
  localities: string[];
  treatments: { label: string; path: string }[];
  guides: { label: string; path: string }[];
  faqs: AreaFaq[];
  nearby: string[];
  /** Page heading, when it is not "Dermatologist near <name>, Bengaluru". */
  h1?: string;
  /** What the clinic must still check. The page is hidden in production until this is empty. */
  confirm?: string[];
};

const CLINIC = 'Medicare Skin & Cosmetic Clinic';

export const AREAS_LAST_UPDATED = '2026-12-23';

type UnconfirmedArea = Pick<Area, 'slug' | 'name' | 'title' | 'h1' | 'description' | 'byMetro' | 'nearby'> & {
  byMetroInShort?: string;
  branchAnswer: string;
  confirm: string[];
};

/** An area page from the location pack: shared text here, only true local facts per area. */
const unconfirmedArea = ({ byMetroInShort, branchAnswer, title, ...a }: UnconfirmedArea): Area => ({
  ...a,
  title: `${title} | Medicare Skin Clinic`,
  quickAnswer: [
    `${CLINIC} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes’ walk from Yelachenahalli Metro. There is no branch in ${a.name}.`,
    byMetroInShort,
  ].filter(Boolean).join(' '),
  localities: [],
  treatments: [
    { label: 'Acne treatment', path: '/treatments/skin/acne-treatment/' },
    { label: 'Skin allergy and itching', path: '/treatments/medical-dermatology/skin-allergies/' },
    { label: 'Pigmentation and melasma', path: '/treatments/skin/pigmentation-treatment/' },
    { label: 'Hair loss assessment', path: '/treatments/hair/hair-loss-treatment/' },
    { label: 'Laser hair reduction', path: '/treatments/laser/laser-hair-reduction/' },
  ],
  guides: [
    { label: 'What to ask before laser treatment', path: '/blog/what-to-ask-before-laser-treatment/' },
    { label: 'Eczema, psoriasis or fungal infection', path: '/blog/eczema-psoriasis-or-fungal-infection/' },
  ],
  faqs: [
    { question: `Is there a Medicare Skin clinic in ${a.name}?`, answer: branchAnswer },
    { question: `What are the clinic's hours for patients from ${a.name}?`, answer: 'Monday to Saturday, 10 am to 6 pm. The clinic is closed on Sunday.' },
    { question: 'How much is a consultation?', answer: '₹700. Procedures and medicines are charged separately, and you are given the cost in writing first.' },
  ],
});

export const areas: Area[] = [
  {
    slug: 'jp-nagar',
    name: 'JP Nagar',
    title: 'Dermatologist near JP Nagar, Bengaluru | Medicare Skin',
    description:
      'Skin, hair and laser consultations with Dr. Sujay M (MBBS, DDVL) for JP Nagar residents. The clinic is in Jyothi Layout, one Green Line metro stop south of JP Nagar station.',
    quickAnswer: `${CLINIC} is one Namma Metro Green Line stop south of JP Nagar station, near Yelachenahalli Metro on Kanakapura Main Road. There is no branch in JP Nagar itself. Dermatologist Dr. Sujay M (MBBS, DDVL) sees patients for skin, hair and laser concerns by appointment.`,
    byMetro:
      'Take the Green Line southbound from JP Nagar station one stop to Yelachenahalli. The clinic is a short walk from the station, behind the Jyothi Kendriya Vidyalaya back gate on 2nd Main, 2nd Cross, Jyothi Layout.',
    byRoad:
      'From the JP Nagar phases along Kanakapura Road, head south on Kanakapura Main Road towards Yelachenahalli and turn into Jyothi Layout near the metro station. Use the Google Maps link on this page for turn-by-turn directions from your phase.',
    localities: ['JP Nagar 1st to 9th Phase', 'Sarakki', 'Puttenahalli', 'Kothnur'],
    treatments: [
      { label: 'Acne treatment', path: '/treatments/skin/acne-treatment/' },
      { label: 'Acne scar treatment', path: '/treatments/skin/acne-scar-treatment/' },
      { label: 'Pigmentation and melasma', path: '/treatments/skin/pigmentation-treatment/' },
      { label: 'Hair loss assessment', path: '/treatments/hair/hair-loss-treatment/' },
      { label: 'Laser hair reduction', path: '/treatments/laser/laser-hair-reduction/' },
      { label: 'HydraFacial', path: '/treatments/aesthetics/hydrafacial/' },
    ],
    guides: [
      { label: 'Acne scars vs. dark marks', path: '/blog/acne-scars-versus-dark-marks/' },
      { label: 'Hard water and hair fall in Bengaluru', path: '/blog/bengaluru-hard-water-hair-fall-solutions/' },
    ],
    faqs: [
      {
        question: 'Does Medicare Skin have a clinic in JP Nagar?',
        answer:
          'No. Medicare Skin has one clinic, in Jyothi Layout near Yelachenahalli Metro Station on Kanakapura Main Road. It is one Green Line stop south of JP Nagar Metro station.',
      },
      {
        question: 'How do I get to Medicare Skin from JP Nagar by metro?',
        answer:
          'Board the Green Line at JP Nagar station heading south and get off at the next stop, Yelachenahalli. The clinic is a short walk from the station, behind the Jyothi Kendriya Vidyalaya back gate.',
      },
      {
        question: 'Do I need an appointment?',
        answer:
          'Yes, please book ahead by phone, WhatsApp or the online request form. A request is confirmed only when clinic staff call or message you back.',
      },
    ],
    nearby: ['jayanagar', 'banashankari', 'kanakapura-road'],
  },
  {
    slug: 'jayanagar',
    name: 'Jayanagar',
    title: 'Dermatologist for Jayanagar Residents | Medicare Skin',
    description:
      'Jayanagar residents can consult Dr. Sujay M (MBBS, DDVL) at Medicare Skin near Yelachenahalli Metro, on the same Green Line as Jayanagar station. Skin, hair and laser care.',
    quickAnswer: `${CLINIC} is on the same Namma Metro Green Line as Jayanagar station, four stops south at Yelachenahalli, off Kanakapura Main Road. There is no branch in Jayanagar. Dr. Sujay M (MBBS, DDVL) offers dermatology, hair and laser consultations by appointment.`,
    byMetro:
      'From Jayanagar station, take the Green Line southbound through Rashtreeya Vidyalaya Road, Banashankari and JP Nagar to Yelachenahalli (four stops). The clinic is a short walk from the station in Jyothi Layout.',
    byRoad:
      'Drive south towards Kanakapura Main Road and continue to Yelachenahalli; the clinic is in Jyothi Layout close to the metro station. Traffic on this stretch varies by time of day, so check live directions before you leave.',
    localities: ['Jayanagar 3rd to 9th Block', 'Jayanagar 4th T Block', 'Tilaknagar', 'Byrasandra'],
    treatments: [
      { label: 'Pigmentation and melasma', path: '/treatments/skin/pigmentation-treatment/' },
      { label: 'Q-switched laser', path: '/treatments/laser/q-switched-laser/' },
      { label: 'Chemical peels', path: '/treatments/skin/chemical-peels/' },
      { label: 'Eczema', path: '/treatments/medical-dermatology/eczema/' },
      { label: 'Psoriasis', path: '/treatments/medical-dermatology/psoriasis/' },
      { label: 'PRP and GFC hair therapy', path: '/treatments/hair/prp-gfc/' },
    ],
    guides: [
      { label: 'Melasma and sun protection', path: '/blog/melasma-sun-protection/' },
      { label: 'Q-switched laser vs. chemical peels', path: '/blog/q-switched-laser-vs-chemical-peels-pigmentation/' },
    ],
    faqs: [
      {
        question: 'Is there a Medicare Skin branch in Jayanagar?',
        answer:
          'No. The only Medicare Skin clinic is in Jyothi Layout near Yelachenahalli Metro Station, four Green Line stops south of Jayanagar station.',
      },
      {
        question: 'What is the easiest way to reach the clinic from Jayanagar?',
        answer:
          'The Green Line metro avoids Kanakapura Road traffic: board at Jayanagar, travel four stops south to Yelachenahalli and walk a short distance to Jyothi Layout.',
      },
      {
        question: 'Who will I see at the clinic?',
        answer:
          'Consultations are with Dr. Sujay M, MBBS, DDVL, registered with the Karnataka Medical Council (registration 63284).',
      },
    ],
    nearby: ['jp-nagar', 'banashankari', 'kanakapura-road'],
  },
  {
    slug: 'banashankari',
    name: 'Banashankari',
    title: 'Dermatologist near Banashankari, Bengaluru | Medicare Skin',
    description:
      'Banashankari residents can see Dr. Sujay M (MBBS, DDVL) at Medicare Skin, two Green Line metro stops south of Banashankari station. Skin, hair and laser consultations.',
    quickAnswer: `${CLINIC} is two Namma Metro Green Line stops south of Banashankari station, near Yelachenahalli Metro on Kanakapura Main Road. There is no branch in Banashankari. Dr. Sujay M (MBBS, DDVL) sees patients for skin, hair and laser concerns by appointment.`,
    byMetro:
      'From Banashankari station, travel two stops south on the Green Line (via JP Nagar) to Yelachenahalli. The clinic is a short walk away in Jyothi Layout, behind the Jyothi Kendriya Vidyalaya back gate.',
    byRoad:
      'From Banashankari, head towards Kanakapura Main Road and drive south to Yelachenahalli. From the 3rd Stage and Kumaraswamy Layout side, inner roads towards Yelachenahalli can be quicker; check live directions.',
    localities: ['Banashankari 2nd and 3rd Stage', 'Kumaraswamy Layout', 'Padmanabhanagar', 'Kathriguppe'],
    treatments: [
      { label: 'Acne scar treatment', path: '/treatments/skin/acne-scar-treatment/' },
      { label: 'Hair loss assessment', path: '/treatments/hair/hair-loss-treatment/' },
      { label: 'Dandruff and scalp care', path: '/treatments/hair/dandruff-scalp/' },
      { label: 'Vitiligo', path: '/treatments/medical-dermatology/vitiligo/' },
      { label: 'Fungal skin infections', path: '/treatments/medical-dermatology/fungal-infections/' },
    ],
    guides: [
      { label: 'Subcision vs. MNRF for acne scars', path: '/blog/subcision-vs-mnrf-acne-scars/' },
      { label: 'Dandruff, scalp psoriasis or seborrheic dermatitis', path: '/blog/dandruff-vs-scalp-psoriasis/' },
    ],
    faqs: [
      {
        question: 'Does Medicare Skin have a branch in Banashankari?',
        answer:
          'No. Medicare Skin has a single clinic in Jyothi Layout near Yelachenahalli Metro Station, two Green Line stops south of Banashankari station.',
      },
      {
        question: 'How far is the clinic from Banashankari Metro station?',
        answer:
          'It is two stops south on the Green Line, through JP Nagar to Yelachenahalli, followed by a short walk to Jyothi Layout.',
      },
      {
        question: 'Can I book a consultation on WhatsApp?',
        answer:
          'Yes. Send a message on WhatsApp to +91 92428 55707 or use the online request form; clinic staff confirm the appointment time with you.',
      },
    ],
    nearby: ['jp-nagar', 'jayanagar', 'kanakapura-road'],
  },
  {
    slug: 'kanakapura-road',
    name: 'Kanakapura Road',
    title: 'Dermatologist on Kanakapura Road, Bengaluru | Medicare Skin',
    description:
      'Medicare Skin is just off Kanakapura Main Road in Jyothi Layout, near Yelachenahalli Metro. Dermatology, hair and laser consultations with Dr. Sujay M (MBBS, DDVL).',
    quickAnswer: `${CLINIC} is just off Kanakapura Main Road in Jyothi Layout, near Yelachenahalli Metro Station. It is close for people living along Kanakapura Road, including Konanakunte Cross, one metro stop south. Dr. Sujay M (MBBS, DDVL) sees patients for skin, hair and laser concerns by appointment.`,
    byMetro:
      'From stations further south on the Green Line, such as Konanakunte Cross, Doddakallasandra or Thalaghattapura, travel north to Yelachenahalli. The clinic is a short walk from the station in Jyothi Layout.',
    byRoad:
      'The clinic is on 2nd Main, 2nd Cross, Jyothi Layout, near the Jyothi Kendriya Vidyalaya back gate and just off Kanakapura Main Road at Yelachenahalli. Open the Google Maps link for exact directions.',
    localities: ['Yelachenahalli', 'Konanakunte Cross', 'Doddakallasandra', 'Thalaghattapura', 'Vajarahalli'],
    treatments: [
      { label: 'Skin allergies', path: '/treatments/medical-dermatology/skin-allergies/' },
      { label: 'Acne treatment', path: '/treatments/skin/acne-treatment/' },
      { label: 'Pigmentation and melasma', path: '/treatments/skin/pigmentation-treatment/' },
      { label: 'Laser hair reduction', path: '/treatments/laser/laser-hair-reduction/' },
      { label: 'Mole and skin growth evaluation', path: '/treatments/medical-dermatology/mole-evaluation/' },
      { label: 'Hair loss assessment', path: '/treatments/hair/hair-loss-treatment/' },
    ],
    guides: [
      { label: 'Winter dry skin and barrier repair', path: '/blog/winter-dry-skin-barrier-repair-bengaluru/' },
      { label: 'Laser hair reduction on Indian skin', path: '/blog/laser-hair-reduction-indian-skin/' },
    ],
    faqs: [
      {
        question: 'Where exactly is Medicare Skin on Kanakapura Road?',
        answer:
          'At 30/3, 2nd Main, 2nd Cross, Jyothi Layout, near Yelachenahalli Metro Station, Kanakapura Main Road, Bengaluru 560078.',
      },
      {
        question: 'Is the clinic close to Konanakunte Cross?',
        answer:
          'Yes. Yelachenahalli is the next Green Line metro stop north of Konanakunte Cross, and the clinic is a short walk from Yelachenahalli station.',
      },
      {
        question: 'Is the clinic open on Sundays?',
        answer:
          'No. The clinic is open Monday to Saturday, 10 am to 6 pm, and is closed on Sundays.',
      },
    ],
    nearby: ['jp-nagar', 'banashankari', 'jayanagar'],
  },
  // Location pack, December 2026. To publish one, check its `confirm` list, then empty it.
  unconfirmedArea({
    slug: 'konanakunte',
    name: 'Konanakunte',
    title: 'Dermatologist near Konanakunte, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic is one metro stop from Konanakunte Cross, near Yelachenahalli Metro. Directions, hours and consultation fee.',
    byMetroInShort: 'From Konanakunte Cross Metro it is one stop north on the Green Line.',
    byMetro: 'Board the Green Line at Konanakunte Cross towards the city and get off at the next station, Yelachenahalli. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, one Green Line stop north of Konanakunte Cross.',
    nearby: ['kanakapura-road', 'jp-nagar'],
    confirm: [
      'Road directions from Konanakunte Cross to the clinic, with the turn into Jyothi Layout.',
      'Travel time by road, off-peak.',
      'BMTC bus routes that stop near the clinic, if patients use them.',
      'Localities patients come from (for example Vasanthapura, Chunchaghatta) to list on the page.',
      'Parking: the site says "ample parking"; say where.',
    ],
  }),
  unconfirmedArea({
    slug: 'uttarahalli',
    name: 'Uttarahalli',
    title: 'Dermatologist near Uttarahalli, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Uttarahalli at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
    nearby: ['banashankari', 'kanakapura-road'],
    confirm: [
      'The road route from Uttarahalli that the clinic recommends, and the travel time.',
      'Whether a metro or bus connection is practical, and which.',
      'Localities patients come from to list on the page.',
    ],
  }),
  unconfirmedArea({
    slug: 'kumaraswamy-layout',
    name: 'Kumaraswamy Layout',
    title: 'Dermatologist near Kumaraswamy Layout',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Kumaraswamy Layout at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
    nearby: ['banashankari', 'kanakapura-road'],
    confirm: [
      'The road route from Kumaraswamy Layout that the clinic recommends, and the travel time.',
      'Whether a metro or bus connection is practical, and which.',
      'Localities patients come from (1st Stage, 2nd Stage) to list on the page.',
    ],
  }),
  unconfirmedArea({
    slug: 'padmanabhanagar',
    name: 'Padmanabhanagar',
    title: 'Dermatologist near Padmanabhanagar',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Padmanabhanagar at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
    nearby: ['banashankari', 'uttarahalli', 'kumaraswamy-layout'],
    confirm: [
      'The road route from Padmanabhanagar that the clinic recommends, and the travel time off-peak.',
      'The nearest metro station for Padmanabhanagar patients (Banashankari is two stops north of Yelachenahalli) and whether patients use it.',
      'Localities patients come from to name on the page, for example Chikkalasandra or Kadirenahalli, if true.',
    ],
  }),
  unconfirmedArea({
    slug: 'vasanthapura',
    name: 'Vasanthapura',
    title: 'Dermatologist near Vasanthapura, Bengaluru',
    h1: 'Dermatologist near Vasanthapura and Subramanyapura, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Vasanthapura and Subramanyapura at its clinic near Yelachenahalli Metro. Directions, hours and fee.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
    nearby: ['kanakapura-road', 'uttarahalli', 'konanakunte'],
    confirm: [
      'The road route from Vasanthapura and from Subramanyapura to the clinic, and the travel time off-peak.',
      'The nearest metro station for these patients, if any use the metro.',
      'Whether enough patients come from Subramanyapura to name it in the heading. If not, remove it from the H1 and description.',
    ],
  }),
  unconfirmedArea({
    slug: 'talaghattapura',
    name: 'Talaghattapura',
    title: 'Dermatologist near Talaghattapura',
    h1: 'Dermatologist near Talaghattapura and Vajarahalli, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic is four Green Line stops from Thalaghattapura, near Yelachenahalli Metro on Kanakapura Road. Directions, hours and fee.',
    byMetroInShort: 'From Thalaghattapura Metro it is four stops north on the Green Line.',
    byMetro: 'Board the Green Line at Thalaghattapura towards Madavara and get off at Yelachenahalli, the fourth stop. From Vajarahalli it is the third stop, and from Doddakallasandra the second. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, four Green Line stops north of Thalaghattapura.',
    nearby: ['kanakapura-road', 'konanakunte'],
    confirm: [
      'Check the stop counts on the Namma Metro map: Thalaghattapura 4, Vajarahalli 3, Doddakallasandra 2.',
      'Road directions along Kanakapura Main Road from Talaghattapura, with the turn into Jyothi Layout, and the travel time.',
      'Localities patients come from to name on the page.',
    ],
  }),
  unconfirmedArea({
    slug: 'anjanapura',
    name: 'Anjanapura',
    title: 'Dermatologist near Anjanapura, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Anjanapura at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.',
    nearby: ['kanakapura-road', 'konanakunte'],
    confirm: [
      'The road route from Anjanapura to the clinic, and the travel time off-peak.',
      'Which metro station Anjanapura patients use (Silk Institute or Konanakunte Cross) and the stop count to Yelachenahalli.',
      'Localities patients come from to name on the page.',
    ],
  }),
  unconfirmedArea({
    slug: 'bannerghatta-road',
    name: 'Bannerghatta Road',
    title: 'Dermatologist near Bannerghatta Road',
    h1: 'Dermatologist for Arekere, Hulimavu and Bannerghatta Road, Bengaluru',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Arekere, Hulimavu and Bannerghatta Road at its clinic near Yelachenahalli Metro. Directions and hours.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road. It is not on Bannerghatta Road.',
    nearby: ['jp-nagar'],
    confirm: [
      'The road route from Arekere and from Hulimavu to the clinic, and the travel time off-peak.',
      'Has the Pink Line (Kalena Agrahara to Tavarekere) opened? If so, give the metro route via Jayadeva Hospital and RV Road, with stop counts.',
      'Whether patients really come from Bannerghatta Road. If few do, leave this page switched off.',
    ],
  }),
  unconfirmedArea({
    slug: 'basavanagudi',
    name: 'Basavanagudi',
    title: 'Dermatologist by Metro from Basavanagudi',
    h1: 'Dermatologist by metro from Basavanagudi: seven stops on the Green Line',
    description: 'Medicare Skin & Cosmetic Clinic is seven Green Line stops from National College station, near Yelachenahalli Metro. Directions, hours and consultation fee.',
    byMetroInShort: 'From National College Metro it is seven stops south on the Green Line.',
    byMetro: 'Board the Green Line at National College towards Silk Institute and get off at Yelachenahalli, the seventh stop. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, seven Green Line stops south of National College.',
    nearby: ['jayanagar', 'banashankari'],
    confirm: [
      'Check the stop count from National College on the Namma Metro map.',
      'Usual journey time by metro from National College.',
      'Whether patients really come from Basavanagudi. If few do, leave this page switched off.',
    ],
  }),
  unconfirmedArea({
    slug: 'btm-layout',
    name: 'BTM Layout',
    title: 'Dermatologist by Metro from BTM Layout',
    h1: 'Dermatologist by metro from BTM Layout: one change at RV Road',
    description: 'Medicare Skin & Cosmetic Clinic is reached from BTM Layout by the Yellow Line and Green Line, with one change at RV Road. Directions, hours and fee.',
    byMetroInShort: 'By metro it is one change, at RV Road.',
    byMetro: 'Take the Yellow Line from BTM Layout towards RV Road, three stops. Change there to the Green Line towards Silk Institute and get off at Yelachenahalli, the third stop. Leave the station towards Jyothi Layout. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
    branchAnswer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, reached from BTM Layout with one change of metro at RV Road.',
    nearby: ['jp-nagar', 'jayanagar'],
    confirm: [
      'Check both stop counts on the Namma Metro map: BTM Layout to RV Road 3, RV Road to Yelachenahalli 3.',
      'The road route along the Outer Ring Road that the clinic recommends, and the travel time off-peak.',
      'Whether patients really come from BTM Layout. If few do, leave this page switched off.',
    ],
  }),
];

/** Areas whose page is public. The others are visible only outside production. */
export const publicAreas = areas.filter((a) => !a.confirm?.length);

export const findArea = (slug: string) => areas.find((a) => a.slug === slug);
