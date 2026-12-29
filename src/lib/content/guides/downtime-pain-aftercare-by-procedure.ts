import type { GuidePost } from './types';

export const downtimeAftercare: GuidePost = {
  slug: 'downtime-pain-aftercare-by-procedure',
  title: 'Downtime, Pain and Aftercare by Procedure',
  h1: 'Downtime, pain and aftercare for lasers, peels, MNRF and PRP',
  description:
    'How much each skin procedure hurts, how long redness or peeling lasts, how many sessions it takes, and the before-and-after care that protects Indian skin.',
  label: 'Downtime, pain and aftercare by procedure',
  topics: ['laser-hair', 'scars', 'peels', 'hair', 'tightening'],
  answers: [
    'What is the real downtime, pain level and aftercare for a procedure?',
    'sunscreen rules, retinoid pauses and redness duration after laser',
    'pre and post care checklist laser hair removal, MNRF, laser toning',
    'which skin treatments have no downtime',
  ],

  quickAnswer:
    'Most skin procedures on Indian skin need little time off: a few hours of redness after laser hair reduction or laser toning, two to five days of redness or light peeling after acne scar treatment or a chemical peel, and about a week after fractional CO2 laser. Sun protection and not picking matter more than anything else you do afterwards.',

  sections: [
    {
      heading: 'Procedure by procedure',
      table: {
        caption: 'What each procedure feels like, the usual downtime and number of sessions',
        columns: ['Procedure', 'Feels like', 'Visible downtime', 'Usual sessions'],
        rows: [
          ['Laser hair reduction', 'Warm pinpricks or a rubber band snap', 'Redness for a few hours', '6 to 8, every 4 to 6 weeks'],
          ['Laser toning (Q-switched)', 'Light snapping warmth', 'Faint redness for a few hours', 'A limited course'],
          ['Chemical peel', 'Tingling or stinging for a few minutes', 'Light peeling for 2 to 5 days', '4 to 6, every 2 to 4 weeks'],
          ['Acne scar treatment (subcision, MNRF, fractional laser)', 'Done under numbing; pressure and heat', 'Redness for 2 to 5 days; about a week after CO2 laser', '3 to 6, every 4 to 6 weeks'],
          ['Microneedling', 'Firm scratching, with numbing cream', 'Redness for 1 to 3 days', 'Often 3 to 5'],
          ['PRP for hair', 'Scalp injections, with numbing', 'Scalp tenderness for a day', '3 to 4, about 4 weeks apart, then top-ups'],
          ['HIFU and RF tightening', 'Heat and prickling, strongest along the jaw', 'Mild redness or tenderness for a few days', 'Usually one'],
        ],
        note: 'Usual figures for planning. Your own plan is confirmed after examination.',
      },
    },
    {
      heading: 'Tell the doctor before any procedure',
      bullets: [
        'Pregnancy or breastfeeding.',
        'Cold sores, now or in the past.',
        'Isotretinoin, blood thinners or any medicine that makes skin sun-sensitive.',
        'A tendency to keloids or to dark marks after injuries.',
        'A recent tan, wax, thread, bleach or facial on the area.',
      ],
    },
    {
      heading: 'Before: what to stop, and when',
      bullets: [
        'Retinoid creams, acids and scrubs on the area: stop a few days before, as advised.',
        'Waxing, threading and plucking before laser hair reduction: stop about four weeks before. Shaving is fine.',
        'Sun: avoid strong sun for two weeks before. Tanned skin is treated at lower settings or rescheduled.',
        'Come with clean skin and no make-up on the area.',
      ],
    },
    {
      heading: 'After: the first week',
      bullets: [
        'Do not pick, scratch or peel. Flaking skin comes away on its own.',
        'Gentle cleanser and the cream you were given. No new products.',
        'Broad-spectrum sunscreen of SPF 30 or higher every morning, reapplied every two to three hours outdoors, with a hat or umbrella.',
        'No hot showers, steam, sauna or heavy workouts for a day or two.',
        'Make-up only after peeling or crusting has finished.',
      ],
    },
    {
      heading: 'Call the clinic if you notice',
      bullets: [
        'Redness or warmth that is spreading.',
        'Pus, or yellow, honey-coloured crusts.',
        'Blisters, or pain that is getting worse instead of better.',
        'A new dark or pale patch.',
        'Fever.',
      ],
    },
    {
      heading: 'Isotretinoin and procedures',
      paragraphs: [
        'Older advice was to wait six months after isotretinoin before any procedure. Indian and American expert groups have since reviewed the evidence and found no good reason to delay laser hair reduction, superficial peels, microneedling or MNRF.',
        'Fully ablative resurfacing and dermabrasion remain exceptions. Tell the doctor what you are taking; the timing is her decision.',
      ],
    },
    {
      heading: 'Planning around work and events',
      paragraphs: [
        'Laser hair reduction, laser toning and HIFU can be fitted around a working day. Allow a weekend for a peel or MNRF, and a full week for fractional CO2 laser.',
        'Before a wedding or an important event, finish peels and lasers at least two weeks ahead.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Which skin treatments have no downtime?',
      answer:
        'Laser hair reduction, laser toning and HIFU usually cause only a few hours to a few days of mild redness. You can normally return to work the same day or the next.',
    },
    {
      question: 'How painful is fractional CO2 laser?',
      answer:
        'It is done under numbing cream. You feel heat and prickling during it and a sunburn-like sting for a few hours after. Of the common procedures it has the most discomfort and the longest healing, about a week.',
    },
    {
      question: 'When can I wear make-up after a peel or laser?',
      answer:
        'Once the skin has stopped peeling or crusting. That is usually a few days after a superficial peel and about a week after fractional CO2 laser. Your doctor will confirm.',
    },
    {
      question: 'Can I go to the gym after laser?',
      answer: 'Wait a day or two. Heat, sweat and friction can irritate freshly treated skin.',
    },
    {
      question: 'Which sunscreen should I use after a procedure?',
      answer:
        'A broad-spectrum sunscreen of SPF 30 or higher, reapplied every two to three hours outdoors, with a hat or umbrella. For melasma, a tinted sunscreen adds protection against visible light.',
    },
  ],

  references: [
    {
      label: 'American Academy of Dermatology: Laser hair removal FAQs',
      url: 'https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs',
    },
    {
      label: 'IADVL: Standard guidelines of care for chemical peels (Indian J Dermatol Venereol Leprol, 2008)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18688104/',
    },
    {
      label: 'American Academy of Dermatology: Microneedling can fade scars, uneven skin tone, and more',
      url: 'https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars',
    },
    {
      label: 'Association of Cutaneous Surgeons (India): safety of procedures in patients on isotretinoin',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5820835/',
    },
    {
      label: 'American Academy of Dermatology: Melasma, diagnosis and treatment',
      url: 'https://www.aad.org/public/diseases/a-z/melasma-treatment',
    },
  ],

  treatmentPaths: [
    '/fees/',
    '/treatments/laser/laser-hair-reduction/',
    '/treatments/skin/chemical-peels/',
    '/treatments/skin/acne-scar-treatment/',
    '/treatments/hair/prp-gfc/',
  ],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: '2026-12-29',
  lastReviewed: '2026-12-29',
  live: true,
  confirm: [],
};
