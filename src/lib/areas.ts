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
  /** true hides the page in production until the clinic confirms the route. */
  draft?: boolean;
};

const CLINIC = 'Medicare Skin & Cosmetic Clinic';

export const AREAS_LAST_UPDATED = '2026-12-23';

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
  {
    // To confirm before removing `draft`: road route, travel time, bus routes, localities.
    slug: 'konanakunte',
    name: 'Konanakunte',
    title: 'Dermatologist near Konanakunte | Medicare Skin Clinic',
    description: 'Medicare Skin & Cosmetic Clinic is one metro stop from Konanakunte Cross, near Yelachenahalli Metro. Directions, hours and consultation fee.',
    quickAnswer: `${CLINIC} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes’ walk from Yelachenahalli Metro. There is no branch in Konanakunte. From Konanakunte Cross Metro it is one stop north on the Green Line.`,
    byMetro:
      'Board the Green Line at Konanakunte Cross towards the city and get off at the next station, Yelachenahalli. The clinic is near the back gate of Jyothi Kendriya Vidyalaya.',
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
      { question: 'Is there a Medicare Skin clinic in Konanakunte?', answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, one Green Line stop north of Konanakunte Cross.' },
      { question: "What are the clinic's hours for patients from Konanakunte?", answer: 'Monday to Saturday, 10 am to 6 pm. The clinic is closed on Sunday.' },
      { question: 'How much is a consultation?', answer: '₹700. Procedures and medicines are charged separately, and you are given the cost in writing first.' },
    ],
    nearby: ['kanakapura-road', 'jp-nagar'],
    draft: true,
  },
  {
    // To confirm before removing `draft`: road route, travel time, metro or bus connection, localities.
    slug: 'uttarahalli',
    name: 'Uttarahalli',
    title: 'Dermatologist near Uttarahalli | Medicare Skin Clinic',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Uttarahalli at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${CLINIC} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes’ walk from Yelachenahalli Metro. There is no branch in Uttarahalli.`,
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
      { question: 'Is there a Medicare Skin clinic in Uttarahalli?', answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.' },
      { question: "What are the clinic's hours for patients from Uttarahalli?", answer: 'Monday to Saturday, 10 am to 6 pm. The clinic is closed on Sunday.' },
      { question: 'How much is a consultation?', answer: '₹700. Procedures and medicines are charged separately, and you are given the cost in writing first.' },
    ],
    nearby: ['banashankari', 'kanakapura-road'],
    draft: true,
  },
  {
    // To confirm before removing `draft`: road route, travel time, metro or bus connection, localities.
    slug: 'kumaraswamy-layout',
    name: 'Kumaraswamy Layout',
    title: 'Dermatologist near Kumaraswamy Layout | Medicare Skin Clinic',
    description: 'Medicare Skin & Cosmetic Clinic sees patients from Kumaraswamy Layout at its clinic near Yelachenahalli Metro, Kanakapura Road. Directions, hours and fee.',
    quickAnswer: `${CLINIC} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes’ walk from Yelachenahalli Metro. There is no branch in Kumaraswamy Layout.`,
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
      { question: 'Is there a Medicare Skin clinic in Kumaraswamy Layout?', answer: 'No. The only clinic is in Jyothi Layout, Yelachenahalli, off Kanakapura Main Road.' },
      { question: "What are the clinic's hours for patients from Kumaraswamy Layout?", answer: 'Monday to Saturday, 10 am to 6 pm. The clinic is closed on Sunday.' },
      { question: 'How much is a consultation?', answer: '₹700. Procedures and medicines are charged separately, and you are given the cost in writing first.' },
    ],
    nearby: ['banashankari', 'kanakapura-road'],
    draft: true,
  },
];

/** Areas whose page is public. Drafts are visible only outside production. */
export const publicAreas = areas.filter((a) => !a.draft);

export const findArea = (slug: string) => areas.find((a) => a.slug === slug);
