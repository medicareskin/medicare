import type { GuidePost } from './types';

export const hairFallTreatments: GuidePost = {
  slug: 'hair-fall-minoxidil-finasteride-prp',
  title: 'Hair Fall: Minoxidil, Finasteride or PRP?',
  h1: 'Hair fall treatment: minoxidil, finasteride or PRP, and which works for what',
  description:
    'Sudden shedding and gradual thinning need different treatment. Where minoxidil, finasteride and PRP fit, how long each takes, and when to see a doctor.',
  label: 'Hair fall: minoxidil, finasteride or PRP',
  topics: ['hair'],
  answers: [
    'hair fall, thinning and alopecia treatment',
    'minoxidil, finasteride, PRP/GFC, FUE hair transplant cost',
    'PRP hair treatment cost in Bangalore',
    'hard water hair fall dermatologist Bangalore',
  ],

  quickAnswer:
    'Hair fall treatment depends on the cause. Sudden shedding after illness, childbirth or stress usually recovers once the trigger is corrected. Gradual thinning at the crown or parting is pattern hair loss, treated long term with minoxidil, with finasteride for men, and with PRP as an add-on. These treatments maintain and thicken hair, and stopping them reverses the gain.',

  sections: [
    {
      heading: 'Shedding or thinning?',
      paragraphs: [
        'Shedding is sudden. Hair comes out in the shower and on the pillow, from all over the scalp, usually two to three months after a fever, surgery, childbirth, a crash diet or a period of major stress.',
        'Thinning is slow. The parting widens, the crown shows through or the hairline recedes over years, and it often runs in the family. Many people have both at once, which is why a scalp examination comes before any treatment.',
      ],
    },
    {
      heading: 'What a dermatologist checks',
      bullets: [
        'The pattern of loss and the scalp itself, often with a magnifying scope.',
        'Your history: illness, delivery, diet, medicines, periods, family pattern.',
        'Blood tests where they are relevant, such as iron stores and thyroid function.',
      ],
    },
    {
      heading: 'Treatments and where each fits',
      table: {
        caption: 'Hair fall treatments, who they are for and what to expect',
        columns: ['Treatment', 'Who it is for', 'What to expect'],
        rows: [
          ['Correcting the cause', 'Sudden, all-over shedding', 'Shedding settles over months once the trigger has passed or been treated'],
          ['Minoxidil lotion or foam', 'Pattern hair loss in men and women', 'Months to show; thickens existing hair; the gain is lost if you stop'],
          ['Finasteride tablets', 'Men with pattern hair loss', 'Slows further loss in most men; prescription only; must be continued'],
          ['PRP injections', 'Pattern hair loss, as an add-on', '3 to 4 sessions about four weeks apart, then occasional top-ups; results vary'],
          ['Hair transplant', 'Stable pattern baldness', 'Surgery; medicines are usually continued afterwards'],
        ],
      },
    },
    {
      heading: 'About minoxidil',
      paragraphs: [
        'Minoxidil is applied to the scalp as directed, usually once or twice a day. It helps early hair loss. It cannot regrow a full head of hair.',
        'Some extra shedding in the first weeks is common and settles. Allow at least four to six months before judging it, and expect the benefit to fade within months if you stop.',
      ],
    },
    {
      heading: 'About finasteride',
      paragraphs: [
        'Finasteride is a prescription tablet for men. It slows further loss in most men who take it, and some regrow hair, particularly when they start early.',
        'A small number of men notice sexual side effects, so it is prescribed after a discussion and reviewed regularly. It is not used in women who are or could become pregnant.',
      ],
    },
    {
      heading: 'Where PRP fits',
      paragraphs: [
        'Platelet-rich plasma is prepared from your own blood and injected into the scalp. It is used alongside medicines for pattern hair loss, not in place of finding the cause.',
        'Responses vary from person to person, and the benefit needs occasional top-up sessions to hold.',
      ],
    },
    {
      heading: 'Supplements, oils and hard water',
      paragraphs: [
        'Supplements help when a deficiency has been found, and rarely otherwise. High-dose biotin can distort some blood test results, so tell your doctor if you take it.',
        'Hard water and harsh styling make hair dry and breakable. That is breakage, which is different from hair falling from the root.',
      ],
    },
    {
      heading: 'See a doctor soon if',
      bullets: [
        'Hair is coming out in round, completely bare patches.',
        'The scalp is painful, red or scaly.',
        'Shedding is heavy and has gone on for more than a few months.',
        'Hair loss comes with irregular periods or new facial hair.',
        'A child is losing hair.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Does minoxidil really work?',
      answer:
        'Yes, for pattern hair loss in many men and women. It thickens existing hair and slows loss. It does not regrow a full head of hair, and it works only while you keep using it.',
    },
    {
      question: 'Is finasteride safe?',
      answer:
        'Most men tolerate it. A small number notice sexual side effects, so it is prescribed after a discussion with the doctor and reviewed regularly. It is not used in women who are or could become pregnant.',
    },
    {
      question: 'How many PRP sessions are needed for hair fall?',
      answer: 'Usually 3 to 4 sessions about four weeks apart, then occasional top-ups.',
    },
    {
      question: 'Is my hair fall due to stress or genetics?',
      answer:
        'Sudden heavy shedding two to three months after an illness, childbirth, crash diet or major stress is usually temporary. Slow thinning at the crown, temples or parting that runs in the family is pattern hair loss. A scalp examination tells them apart.',
    },
    {
      question: 'Will my hair grow back after illness or delivery?',
      answer:
        'Usually, yes. This kind of shedding is temporary, and thickness recovers over several months once the trigger has passed.',
    },
  ],

  references: [
    {
      label: 'American Academy of Dermatology: Hair loss, diagnosis and treatment',
      url: 'https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat',
    },
    {
      label: 'American Academy of Dermatology: Male pattern hair loss treatment',
      url: 'https://www.aad.org/public/diseases/hair-loss/treatment/male-pattern-hair-loss-treatment',
    },
    { label: 'DermNet: Telogen effluvium', url: 'https://dermnetnz.org/topics/telogen-effluvium' },
    { label: 'DermNet: Female pattern hair loss', url: 'https://dermnetnz.org/topics/female-pattern-hair-loss' },
  ],

  treatmentPaths: [
    '/treatments/hair/hair-loss-treatment/',
    '/treatments/hair/prp-gfc/',
    '/blog/bengaluru-hard-water-hair-fall-solutions/',
    '/blog/prp-vs-gfc-hair-loss/',
  ],
  feePath: '/treatments/hair/prp-gfc/',

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: '2026-12-29',
  lastReviewed: '2026-12-29',
  live: true,
  confirm: [],
};
