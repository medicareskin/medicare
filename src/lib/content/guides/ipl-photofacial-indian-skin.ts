import type { GuidePost } from './types';

export const iplGuide: GuidePost = {
  slug: 'ipl-photofacial-indian-skin',
  title: 'IPL Photofacial: Is It Safe on Indian Skin',
  h1: 'IPL photofacial on Indian skin: what it treats, the risks and the alternatives',
  description:
    'IPL is a broad flash of light, not a laser. What it treats, how many sessions, why brown skin carries more risk of pigment change, and safer alternatives.',
  label: 'IPL photofacial on Indian skin',
  topics: ['rosacea', 'pigmentation'],
  answers: [
    'IPL (intense pulsed light) photofacial',
    'rosacea, redness, broken capillaries and sunspots',
    'is IPL safe for Indian skin',
    'IPL vs laser hair removal',
    'IPL photofacial in Bangalore',
  ],

  quickAnswer:
    'IPL, or intense pulsed light, is a broad flash of light, not a laser. It treats redness, broken capillaries, sun spots and unwanted hair, usually in 4 to 6 sessions. Skin pigment absorbs part of its energy, so brown skin has a higher risk of dark or pale patches. On Indian skin a laser is often the safer choice.',

  keyFacts: [
    ['Is it a laser?', 'No. Many wavelengths in each flash'],
    ['Sessions', 'Usually 4 to 6, 3 to 6 weeks apart'],
    ['Time per session', 'About 20 minutes'],
    ['Afterwards', 'A sunburn-like feeling for a few days'],
    ['On brown skin', 'Higher risk of dark or pale patches'],
  ],

  sections: [
    {
      heading: 'What IPL is',
      paragraphs: [
        'A laser produces one wavelength of light. IPL uses a flashlamp that produces many wavelengths at once, with filters to cut off the ones that are not wanted.',
        'The light is absorbed by coloured targets in the skin: the red of blood vessels, the brown of pigment and the dark colour of hair. It turns to heat there and damages the target.',
      ],
    },
    {
      heading: 'What it is used for',
      table: {
        caption: 'Uses of IPL and how they apply to Indian skin',
        columns: ['Concern', 'How IPL acts', 'On Indian skin'],
        rows: [
          ['Facial redness, rosacea and broken capillaries', 'Heats the blood in small vessels', 'Used with caution, at conservative settings'],
          ['Sun spots and freckles', 'Heats pigment so that the spot crusts and sheds', 'The surrounding skin also absorbs the light, so marks are a risk'],
          ['Unwanted hair', 'Heats the hair root', 'A long-pulsed Nd:YAG or diode laser is usually preferred'],
          ['Sun-damaged, uneven skin', 'A series of sessions for tone and texture', 'Results are modest'],
          ['Mild acne', 'May help as an addition to treatment', 'Not a first choice'],
        ],
      },
    },
    {
      heading: 'Why brown skin needs more caution',
      paragraphs: [
        'The pigment that gives skin its colour absorbs light across the same range that IPL uses. The darker or more tanned the skin, the more of the flash it takes up before the light reaches its target.',
        'The result can be a blister, then a dark or pale patch. The risk rises with higher energy, longer pulses and darker skin. Operators reduce it with longer-wavelength filters, longer gaps between pulses and cooling, but the margin is narrower than with a well-chosen laser.',
        'Hair removal with IPL on darker skin has also, in some people, been followed by more hair growth instead of less.',
      ],
    },
    {
      heading: 'Who should wait, or avoid it',
      bullets: [
        'Anyone with a tan or a recent sunburn.',
        'Women who are pregnant or breastfeeding.',
        'People with very dark skin, unless the doctor judges it safe at specific settings.',
        'People with a history of cold sores, who may need preventive tablets first.',
        'People with melasma, who should be assessed first. IPL has been used for it, but melasma can darken again after light and heat.',
        'Anyone with a spot that has not been diagnosed. A doctor should confirm what it is before it is treated.',
      ],
    },
    {
      heading: 'What a session is like',
      paragraphs: [
        'You wear eye shields throughout, because the light can injure the eye. A cold gel is spread on the skin and a glass treatment head delivers the flashes. Each one feels like a hot snap.',
        'A session takes about 20 minutes, and most people return to work the same day.',
      ],
    },
    {
      heading: 'Afterwards',
      bullets: [
        'Pinkness, soreness and a mild sunburn feeling for a few days.',
        'Treated brown spots may look darker before they flake off.',
        'Bruising in up to one person in ten.',
        'Blisters, dark or pale patches and scarring are uncommon. Report them to the clinic.',
        'Avoid sun exposure in the weeks before and after, and use sunscreen daily.',
      ],
    },
    {
      heading: 'IPL compared with laser',
      table: {
        caption: 'IPL compared with laser',
        columns: ['', 'IPL', 'Laser'],
        rows: [
          ['Light', 'Many wavelengths', 'One wavelength'],
          ['Targets', 'Several at once', 'One, chosen precisely'],
          ['On brown skin', 'A narrower safety margin', 'A wider margin with the right wavelength'],
          ['Hair reduction', 'Works best on dark hair and light skin', 'Nd:YAG and diode lasers are preferred for Indian skin'],
        ],
      },
    },
    {
      heading: 'Home IPL devices',
      paragraphs: [
        'Home hair-removal devices are lower in power than clinic machines. Most carry a skin tone chart and state that they are not for dark skin. Check the chart before you buy, and never use one on tanned skin, over tattoos or near the eyes.',
      ],
    },
  ],

  faqs: [
    {
      question: 'What is an IPL photofacial?',
      answer:
        'It is a light treatment for redness, sun spots and uneven tone. A flashlamp delivers pulses of light that are absorbed by blood vessels and pigment in the skin.',
    },
    {
      question: 'Is IPL a laser?',
      answer:
        'No. A laser emits one wavelength. IPL emits many wavelengths in each flash and uses filters to narrow them.',
    },
    {
      question: 'Is IPL safe for Indian skin?',
      answer:
        'It carries more risk on brown skin than on fair skin, because skin pigment absorbs the light. It can be done at conservative settings by an experienced doctor, but a laser is often the safer choice.',
    },
    {
      question: 'What does IPL treat?',
      answer:
        'Facial redness, rosacea, broken capillaries, sun spots and freckles, and unwanted dark hair. It is also used for sun-damaged skin and sometimes for acne.',
    },
    {
      question: 'Does IPL help rosacea and facial redness?',
      answer:
        'It is one of the treatments used for the redness and visible vessels of rosacea. It does not cure rosacea, and triggers still need managing.',
    },
    {
      question: 'Can IPL treat melasma?',
      answer:
        'It needs great caution. IPL has been used for melasma, but melasma can darken again after heat and light, and brown skin is prone to marks. Creams and sun protection come first.',
    },
    {
      question: 'How many IPL sessions are needed?',
      answer: 'Usually 4 to 6, spaced 3 to 6 weeks apart. Each session takes about 20 minutes.',
    },
    {
      question: 'Does IPL hurt?',
      answer:
        'Each flash feels like a hot snap, similar to a rubber band. Cold gel and cooling help, and numbing cream is occasionally used.',
    },
    {
      question: 'What is the downtime after IPL?',
      answer:
        'Most people return to work the same day. Expect pinkness and a mild sunburn feeling for a few days, and treated brown spots may darken before they flake off.',
    },
    {
      question: 'What are the side effects of IPL?',
      answer:
        'Pain during treatment, redness and soreness are common. Bruising occurs in up to one in ten. Blisters, dark or pale patches, loss of hair in the area and scarring are uncommon.',
    },
    {
      question: 'IPL or laser hair removal: which is better for Indian skin?',
      answer:
        'Laser. Long-pulsed Nd:YAG and diode lasers are preferred for hair reduction on Indian skin because they have a wider safety margin than IPL.',
    },
    {
      question: 'Can IPL remove a tan?',
      answer:
        'No. Tanned skin should not be treated with IPL at all, because the extra pigment absorbs the light and raises the risk of blisters and marks.',
    },
    {
      question: 'Who should not have IPL?',
      answer:
        "Anyone with a tan or recent sunburn, and women who are pregnant or breastfeeding. People with darker skin, melasma or a history of cold sores need a doctor's assessment first.",
    },
    {
      question: 'Are home IPL devices safe for Indian skin?',
      answer:
        'Many are not designed for darker skin. Check the skin tone chart that comes with the device, and do not use it if your skin tone is outside the range.',
    },
    {
      question: 'How much does an IPL photofacial cost in Bangalore?',
      answer:
        'It is charged per session, and a course is usually 4 to 6 sessions. Ask for the price per session and for the course, and which machine is used.',
    },
  ],

  references: [
    {
      label: 'DermNet: Intense pulsed light therapy',
      url: 'https://dermnetnz.org/topics/intense-pulsed-light-therapy',
    },
    {
      label: 'StatPearls: Intense pulsed light (IPL) therapy',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK580525/',
    },
    {
      label: 'Intense pulsed light (IPL): a review (Lasers Surg Med, 2010)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20166155/',
    },
    {
      label: 'DermNet: Laser therapy in skin of colour',
      url: 'https://dermnetnz.org/topics/laser-therapy-in-skin-of-colour',
    },
  ],

  treatmentPaths: [
    '/treatments/skin/rosacea/',
    '/treatments/skin/pigmentation-treatment/',
    '/blog/which-laser-is-safe-for-indian-skin/',
    '/treatments/laser/laser-hair-reduction/',
  ],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: null,
  lastReviewed: null,
  live: false,
  confirm: [
    'Does the clinic have an IPL machine? The website does not list one. If not, this guide can stay as advice and say what the clinic uses instead.',
    "The doctor's view on IPL for Fitzpatrick type IV and V skin: does she use it, and for what?",
    'What does the clinic use for facial redness and visible vessels?',
    'The paragraph on home IPL devices is general advice. The doctor should confirm or remove it.',
    'Fee per session, if offered.',
  ],
};
