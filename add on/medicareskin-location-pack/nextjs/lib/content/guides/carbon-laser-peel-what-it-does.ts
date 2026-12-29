import type { GuidePost } from './types';

export const carbonPeelGuide: GuidePost = {
  slug: 'carbon-laser-peel-what-it-does',
  title: 'Carbon Laser Peel: What It Does and FAQs',
  h1: 'Carbon laser peel (Hollywood peel): what it does, who it suits and how long it lasts',
  description:
    'A carbon laser peel uses carbon lotion and a Q-switched laser to reduce oil and refine the look of pores. What studies show, sessions, safety and FAQs.',
  label: 'Carbon laser peel: what it does',
  topics: ['q-switched', 'acne'],
  answers: [
    'carbon laser peel (Hollywood peel)',
    'oily skin, enlarged pores and instant brightening',
    'is carbon laser peel safe for Indian skin',
    'carbon peel cost in Bangalore',
  ],

  quickAnswer:
    'A carbon laser peel is a layer of carbon lotion spread on the face and then cleared with a Q-switched Nd:YAG laser. It reduces surface oil and can improve acne and the look of open pores. The studies are small, the effect is temporary and sessions need repeating. It does not treat deep scars or melasma.',

  keyFacts: [
    ['Also called', 'Hollywood peel, carbon facial'],
    ['What is used', 'Carbon lotion and a 1064 nm Q-switched Nd:YAG laser'],
    ['Sessions in studies', 'Three, two weeks apart'],
    ['Time per session', 'About 30 minutes'],
    ['Downtime', 'Usually none; mild redness for a few hours'],
  ],

  sections: [
    {
      heading: 'What happens in a session',
      bullets: [
        'The face is cleansed and a thin layer of carbon lotion is applied and left for 10 to 20 minutes, so that it settles into the pores.',
        'A first pass of the laser at a gentle setting warms the skin.',
        'A second pass in Q-switched mode breaks up the carbon, taking surface oil and dead cells with it. You hear a crackling sound and feel warmth and light prickling.',
        'The skin is cleaned and sunscreen is applied. The whole visit takes about half an hour.',
      ],
    },
    {
      heading: 'What it can do, and what it cannot',
      table: {
        caption: 'What to expect from a carbon laser peel, by concern',
        columns: ['Concern', 'What to expect'],
        rows: [
          ['Oily skin', 'Less shine for a time'],
          ['Open pores', 'Pores look smaller while oil is reduced. They do not close'],
          ['Acne', 'Fewer inflamed spots in small studies, as an addition to acne treatment'],
          ['Dull skin', 'A brighter, smoother look that is temporary'],
          ['Pitted acne scars', 'Little effect'],
          ['Melasma and dark patches', 'Not what it is used for'],
          ['Loose skin', 'Not what it is used for'],
        ],
      },
    },
    {
      heading: 'What the studies show',
      paragraphs: [
        'A randomised trial treated one side of the face in 22 people with acne, using three sessions two weeks apart. A study from India, in brown skin, reported a significant fall in inflamed acne spots after three sessions.',
        'These studies are small and short, so they cannot show how long the benefit lasts. It is best seen as a refresher and an addition to acne treatment, not a replacement for it.',
      ],
    },
    {
      heading: 'Carbon peel, chemical peel or laser toning',
      table: {
        caption: 'Carbon laser peel compared with a chemical peel and laser toning',
        columns: ['', 'Carbon laser peel', 'Chemical peel', 'Laser toning'],
        rows: [
          ['What is used', 'Carbon lotion plus a Q-switched laser', 'An acid applied for a few minutes', 'A Q-switched laser alone, at low energy'],
          ['Mainly for', 'Oil, pores, a quick glow, some acne', 'Acne, tan and pigmentation', 'Stubborn pigmentation and melasma'],
          ['Downtime', 'Usually none', 'Light peeling for 2 to 5 days', 'Faint redness for a few hours'],
          ['Evidence', 'Small studies', 'Long-established, with Indian guidelines', 'Widely reviewed; known risks if overdone'],
        ],
      },
    },
    {
      heading: 'Safety on Indian skin',
      paragraphs: [
        'The 1064 nm wavelength is the one least absorbed by skin pigment, and the peel uses low energy, which is why it is used on brown skin. It is still a laser procedure: eye shields are worn, and settings are chosen for your skin.',
      ],
      bullets: [
        'Expect warmth and mild redness for a few hours.',
        'Tanned skin is treated later, not sooner.',
        'A burn, a dark patch or a pale patch is uncommon but possible, as with any laser.',
      ],
    },
    {
      heading: 'Tell the doctor before treatment if',
      bullets: [
        'You have a cold sore, an infection or an eczema flare on the face.',
        'You are pregnant.',
        'You take isotretinoin or use retinoid creams.',
        'You have melasma. Heat can aggravate it, and it needs its own plan.',
      ],
    },
    {
      heading: 'Aftercare',
      bullets: [
        'Sunscreen every morning, reapplied outdoors.',
        'Gentle cleanser and moisturiser for two or three days. No scrubs or acids.',
        'Avoid steam, sauna and very hot water for a day.',
      ],
    },
  ],

  faqs: [
    {
      question: 'What is a carbon laser peel?',
      answer:
        'It is a laser facial. A carbon lotion is applied to the skin and then broken up with a Q-switched Nd:YAG laser, which lifts away oil and surface debris with it.',
    },
    {
      question: 'Why is it called a Hollywood peel?',
      answer:
        'It is a marketing name. It refers to the quick glow with no downtime, which made the treatment popular before events.',
    },
    {
      question: 'Does a carbon laser peel help acne?',
      answer:
        'It can reduce inflamed acne spots, according to small studies, including one in Indian skin. It is an addition to acne treatment, not a replacement for it.',
    },
    {
      question: 'Does a carbon laser peel shrink open pores?',
      answer:
        'It makes pores look smaller for a while by clearing oil and debris. Pores do not close permanently, and the effect fades as oil returns.',
    },
    {
      question: 'How many carbon peel sessions are needed?',
      answer:
        'Studies used three sessions two weeks apart. Because the effect is temporary, maintenance sessions are usually suggested.',
    },
    {
      question: 'How long does the glow last?',
      answer:
        'It is temporary. There is no good study of how long it lasts, and it varies with how oily your skin is.',
    },
    {
      question: 'Does a carbon laser peel hurt?',
      answer:
        'No. Most people feel warmth and light prickling, and hear a crackling sound as the carbon breaks up. Most need no numbing.',
    },
    {
      question: 'Is there any downtime after a carbon peel?',
      answer: 'Usually none. Mild redness settles in a few hours, and you can return to work.',
    },
    {
      question: 'Is a carbon laser peel safe for Indian skin?',
      answer:
        'Yes, when done by a trained person at suitable settings. It uses the laser wavelength least absorbed by skin pigment. It should not be done on tanned or inflamed skin.',
    },
    {
      question: 'Carbon peel or chemical peel: which is better?',
      answer:
        'They do different things. A chemical peel has stronger evidence for acne, tan and pigmentation but causes some peeling. A carbon peel gives a quick refresh with no downtime.',
    },
    {
      question: 'Carbon peel or HydraFacial: which should I choose?',
      answer:
        'Both are refreshers with no downtime. A HydraFacial cleans and hydrates with suction and serums. A carbon peel uses a laser and suits oilier skin. Neither treats pigmentation or scars.',
    },
    {
      question: 'Can a carbon peel remove tan or pigmentation?',
      answer:
        'It can make skin look brighter briefly, but it is not a treatment for melasma or dark patches. Those need a diagnosis and their own plan.',
    },
    {
      question: 'Can I have a carbon peel before a wedding or event?',
      answer:
        'Yes, but not for the first time in the same week. Have a trial session a few weeks before, so you know how your skin responds.',
    },
    {
      question: 'Is a carbon peel the same as laser toning?',
      answer:
        'No. Both use a Q-switched Nd:YAG laser, but laser toning uses no carbon and is aimed at pigment. A carbon peel is aimed at oil, pores and surface texture.',
    },
    {
      question: 'How much does a carbon laser peel cost in Bangalore?',
      answer:
        'It is charged per session. Ask for the price per session and how many sessions are suggested, and remember that the effect needs maintenance.',
    },
  ],

  references: [
    {
      label: 'Acne treated with quasi-long pulse and Q-switched 1064 nm Nd:YAG laser with a carbon suspension: randomised split-face study (J Am Acad Dermatol, 2012)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22033354/',
    },
    {
      label: 'Efficacy of carbon peel laser in acne vulgaris in skin of color: a single-centre prospective study',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10768957',
    },
    {
      label: 'Carbon peeling laser treatment to improve skin texture, pores and acne lesions: a retrospective study (Medicina, 2022)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9698849',
    },
    {
      label: 'Laser carbon peel: new armamentarium for inflammatory acne (J Cutan Aesthet Surg, 2023)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10405552',
    },
  ],

  treatmentPaths: [
    '/treatments/laser/q-switched-laser/',
    '/treatments/skin/acne-treatment/',
    '/blog/laser-toning-for-melasma/',
    '/blog/which-chemical-peel-for-which-problem/',
  ],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: null,
  lastReviewed: null,
  live: false,
  confirm: [
    'Does the clinic offer carbon laser peels? It has a Q-switched laser, but the website does not list this treatment.',
    "The clinic's own protocol: lotion time, number of passes, sessions and gap.",
    'Does the doctor do it for patients on isotretinoin or in pregnancy?',
    'Fee per session.',
  ],
};
