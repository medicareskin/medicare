import type { GuidePost } from './types';

export const rashCompared: GuidePost = {
  slug: 'eczema-psoriasis-or-fungal-infection',
  title: 'Eczema, Psoriasis or Fungal Infection?',
  h1: 'Eczema, psoriasis or fungal infection: how to tell red, itchy patches apart',
  description:
    'Ringworm, eczema and psoriasis look alike but need opposite treatments. How to tell them apart, and why steroid creams make fungal infection worse.',
  label: 'Eczema, psoriasis or fungal infection',
  topics: ['eczema', 'psoriasis', 'fungal'],
  answers: [
    'eczema, psoriasis and fungal infection rash',
    'identifying red, itchy, scaly patches and steroid-free options',
    'best skin specialist for eczema / psoriasis Bangalore',
    'why does my fungal infection keep coming back',
  ],

  quickAnswer:
    'A ring-shaped patch with a raised, scaly edge and a clearer centre is usually a fungal infection. Dry, very itchy patches with no clear edge, in the skin creases, suggest eczema. Thick, sharply edged plaques with silvery scale on the elbows, knees or scalp suggest psoriasis. Do not use a steroid or mixed cream until a doctor confirms the cause.',

  sections: [
    {
      heading: 'The three side by side',
      table: {
        caption: 'Fungal infection, eczema and psoriasis compared',
        columns: ['', 'Fungal infection (ringworm)', 'Eczema', 'Psoriasis'],
        rows: [
          ['Shape and edge', 'A ring with a raised, red, scaly edge and a clearer centre', 'Dry patches with no clear edge', 'Raised plaques with a sharp edge'],
          ['Scale', 'Fine, mostly at the edge', 'Fine; skin may crack or weep', 'Thick and silvery-white'],
          ['Usual places', 'Groin, buttocks, waist, body folds, feet', 'Elbow and knee creases, neck, hands, eyelids', 'Elbows, knees, scalp, lower back, nails'],
          ['Itch', 'Often marked; worse with sweat', 'Intense; often worse at night', 'Mild to moderate'],
          ['Spreads to others', 'Yes', 'No', 'No'],
          ['A useful clue', 'Often on one side or uneven', 'Asthma or allergies in you or the family', 'Pitted nails, joint pain, family history'],
        ],
        note: 'These are typical patterns. Early or treated rashes often look different, which is why examination matters.',
      },
    },
    {
      heading: 'Why steroid creams are a trap',
      paragraphs: [
        'Many creams sold over the counter in India combine a strong steroid with an antifungal and an antibiotic. On a fungal rash the steroid calms the redness and itch within days, so the cream seems to work.',
        'Meanwhile the fungus spreads. When the cream is stopped the rash returns larger and less ring-like, and harder to recognise and treat. Dermatologists call this steroid-modified tinea.',
        'Indian expert groups advise against steroid creams for fungal infection, on their own or mixed with an antifungal. Long use on the groin and folds also thins the skin and leaves stretch marks.',
      ],
    },
    {
      heading: 'How a dermatologist confirms it',
      paragraphs: [
        'Most of the time the pattern on the skin gives the answer. When it does not, a quick scraping from the edge of the patch is examined under a microscope for fungus. A small skin sample is rarely needed.',
      ],
    },
    {
      heading: 'What treatment looks like',
      bullets: [
        'Fungal infection: an antifungal cream, with tablets if it is widespread or has been treated with steroids. Treatment continues for about two weeks after the skin looks clear. Family members with a rash are treated too, and clothes and towels are washed and dried well.',
        'Eczema: regular moisturising is the base. Flares are settled with a prescribed cream for a limited time. Non-steroid creams are an option for sensitive areas and long-term control.',
        'Psoriasis: prescribed creams for limited areas; light therapy, tablets or injections when it is widespread. It is a long-term condition that can be kept under control.',
      ],
    },
    {
      heading: 'See a doctor soon if',
      bullets: [
        'A rash returns every time you stop a cream.',
        'It is spreading despite treatment, or is on the face or groin.',
        'The skin is weeping, crusted or painful, or you have a fever.',
        'You have joint pain or stiffness along with a scaly rash.',
        'The rash is on a child.',
      ],
    },
  ],

  faqs: [
    {
      question: 'How do I know if my rash is fungal or eczema?',
      answer:
        'A fungal rash is usually a ring with a raised, scaly edge and a clearer centre, often in the groin or folds and worse with sweat. Eczema is dry and itchy without a clear edge and favours skin creases. When in doubt, a skin scraping settles it.',
    },
    {
      question: 'Can I use a steroid cream for ringworm?',
      answer:
        'No. It reduces the itch for a few days while the fungus spreads, and the infection becomes harder to recognise and treat. Use only what a doctor prescribes.',
    },
    {
      question: 'Is psoriasis contagious?',
      answer:
        'No. Psoriasis and eczema do not spread from person to person. Fungal infections do, through skin contact, towels and clothing.',
    },
    {
      question: 'Why does my fungal infection keep coming back?',
      answer:
        'Common reasons are stopping treatment as soon as the itch settles, using steroid-containing creams, an untreated family member and damp clothing. Treatment usually continues for about two weeks after the skin looks clear.',
    },
    {
      question: 'Are there steroid-free treatments for eczema?',
      answer:
        'Yes. Regular moisturising is the base of treatment, and doctors can prescribe non-steroid creams for sensitive areas or long-term control.',
    },
  ],

  references: [
    { label: 'DermNet: Tinea corporis', url: 'https://dermnetnz.org/topics/tinea-corporis' },
    { label: 'DermNet: Tinea incognita (steroid-modified tinea)', url: 'https://dermnetnz.org/topics/tinea-incognito' },
    { label: 'DermNet: Psoriasis', url: 'https://dermnetnz.org/topics/psoriasis' },
    {
      label: 'IADVL Task Force against Recalcitrant Tinea: consensus on the management of glabrous tinea (2020)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32832435/',
    },
    {
      label: 'Expert consensus on the management of dermatophytosis in India (BMC Dermatology, 2018)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6057051/',
    },
  ],

  treatmentPaths: [
    '/treatments/medical-dermatology/fungal-infections/',
    '/treatments/medical-dermatology/eczema/',
    '/treatments/medical-dermatology/psoriasis/',
    '/treatments/medical-dermatology/skin-allergies/',
  ],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: '2026-12-29',
  lastReviewed: '2026-12-29',
  live: true,
  confirm: [],
};
