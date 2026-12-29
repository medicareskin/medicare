import type { GuidePost } from './types';

export const chemicalPeelTypes: GuidePost = {
  slug: 'which-chemical-peel-for-which-problem',
  title: 'Which Chemical Peel for Which Problem?',
  h1: 'Which chemical peel for which problem: glycolic, salicylic, mandelic, yellow and TCA',
  description:
    'Glycolic, salicylic, lactic, mandelic, yellow and TCA peels compared for acne, tan and pigmentation on Indian skin, with sessions, downtime and risks.',
  label: 'Which chemical peel for which problem',
  topics: ['peels', 'pigmentation', 'acne'],
  answers: [
    'chemical peels for acne, tanning and pigmentation',
    'glycolic vs salicylic vs TCA vs yellow peel vs mandelic acid downtime',
    'chemical peel for acne scars and tanning Bangalore',
    'are chemical peels safe for Indian skin',
  ],

  quickAnswer:
    'A chemical peel is an acid applied by a doctor for a few minutes to shed the top layers of skin. On Indian skin, superficial peels are the safe standard: salicylic for oily, acne-prone skin, glycolic or lactic for tan and dullness, and mandelic for sensitive skin. Expect 4 to 6 sessions, 2 to 4 weeks apart, with light peeling.',

  keyFacts: [
    ['Usual sessions', '4 to 6'],
    ['Gap between sessions', '2 to 4 weeks'],
    ['Downtime', 'Light peeling for 2 to 5 days'],
    ['Depth considered safe on Indian skin', 'Superficial'],
    ['Main risk', 'Dark marks, if the peel is too deep or the skin is sun-exposed'],
  ],

  sections: [
    {
      heading: 'Depth matters more than the name',
      paragraphs: [
        'Peels are grouped by how deep they go: superficial, medium and deep. The deeper the peel, the stronger the effect and the higher the risk of dark marks on brown skin.',
        'Indian dermatology guidelines consider superficial peels safe for Indian patients, advise great caution with medium-depth peels on darker skin, and do not recommend deep peels.',
      ],
    },
    {
      heading: 'The common peels compared',
      table: {
        caption: 'Chemical peels used on Indian skin and what each is chosen for',
        columns: ['Peel', 'Often chosen for', 'Afterwards'],
        rows: [
          ['Salicylic acid', 'Oily skin, active acne, blackheads', 'Mild dryness and fine flaking'],
          ['Glycolic acid', 'Tan, dullness, uneven tone', 'Tingling, then light peeling'],
          ['Lactic acid', 'Dry or sensitive skin, mild pigmentation', 'Little visible peeling'],
          ['Mandelic acid', 'Sensitive or acne-prone skin, darker skin tones', 'Usually mild'],
          ['Retinol-based "yellow" peel', 'Pigmentation and sun damage', 'Visible peeling for several days'],
          ['TCA, at low strength or on single scars', 'Stubborn pigmentation; ice pick scars (TCA CROSS)', 'Whitening of the spot, then a small crust'],
        ],
        note: 'The peel and its strength are chosen after examining your skin. Many plans alternate or combine peels.',
      },
    },
    {
      heading: 'Sessions and downtime',
      paragraphs: [
        'A course is usually 4 to 6 sessions, 2 to 4 weeks apart. Most superficial peels cause fine flaking for two to five days, not sheets of skin coming away.',
        'You can usually return to work the next day. Plan a peel at least two weeks before an event, not the week of it.',
      ],
    },
    {
      heading: 'Before a peel',
      bullets: [
        'Use sunscreen daily, and any preparation cream you are prescribed, for the weeks before.',
        'Stop scrubs, retinoid creams, waxing, threading and bleaching on the area a few days before, as advised.',
        'Tell the doctor about cold sores, isotretinoin, pregnancy, a tendency to keloids, and any recent facial procedure.',
      ],
    },
    {
      heading: 'After a peel',
      bullets: [
        'Gentle cleanser, plain moisturiser and sunscreen. Nothing else until the skin has settled.',
        'Do not pick or pull at flaking skin. That is how dark marks form.',
        'Keep out of strong sun, and wear a hat or carry an umbrella.',
        'Restart your usual active creams only when the doctor says so.',
      ],
    },
    {
      heading: 'Risks on brown skin',
      paragraphs: [
        'The commonest problem is a dark mark where the skin was irritated. It is more likely with deeper peels, sun exposure and picking, and it usually fades with treatment.',
        'Less often a peel can trigger a cold sore, lasting redness or an infection. A medical-strength acid needs timing and neutralising; left on too long it can burn.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Which chemical peel is used for acne?',
      answer:
        'Salicylic acid peels are the usual choice for oily, acne-prone skin because the acid works inside oil-filled pores. Mandelic or combination peels are used when marks and sensitivity are also a concern.',
    },
    {
      question: 'Which peel is used for tan and pigmentation?',
      answer:
        'Glycolic and lactic acid peels for tan and dullness. Combination, retinol-based or low-strength TCA peels for stubborn pigmentation, chosen after examining your skin.',
    },
    {
      question: 'How many chemical peel sessions will I need?',
      answer: 'Usually 4 to 6, spaced 2 to 4 weeks apart.',
    },
    {
      question: 'Are chemical peels safe for Indian skin?',
      answer:
        'Superficial peels are considered safe on Indian skin when the skin is prepared and protected from the sun. Deeper peels carry a real risk of dark marks and are used with great caution or not at all.',
    },
    {
      question: 'Does a chemical peel hurt?',
      answer:
        'You feel tingling or stinging for a few minutes while the acid is on. Afterwards the skin feels tight and flakes lightly for two to five days.',
    },
  ],

  references: [
    {
      label: 'IADVL: Standard guidelines of care for chemical peels (Indian J Dermatol Venereol Leprol, 2008)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18688104/',
    },
    {
      label: 'Complications of chemical peels and how to prevent them (PubMed Central)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3560165/',
    },
  ],

  treatmentPaths: [
    '/treatments/skin/chemical-peels/',
    '/treatments/skin/pigmentation-treatment/',
    '/treatments/skin/acne-treatment/',
  ],
  feePath: '/treatments/skin/chemical-peels/',

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: '2026-12-29',
  lastReviewed: '2026-12-29',
  live: true,
  confirm: [],
};
