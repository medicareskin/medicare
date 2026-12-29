import type { GuidePost } from './types';

export const tattooRemovalGuide: GuidePost = {
  slug: 'laser-tattoo-removal-sessions-risks',
  title: 'Laser Tattoo Removal: Sessions and Risks',
  h1: 'Laser tattoo removal on Indian skin: sessions, colours, pain and risks',
  description:
    'How laser tattoo removal works, how many sessions it takes, which ink colours are hardest, what it feels like, and the risks on brown skin.',
  label: 'Laser tattoo removal: sessions and risks',
  topics: ['q-switched'],
  answers: [
    'laser tattoo removal sessions and cost',
    'Q-switched Nd:YAG and picosecond lasers for black vs coloured ink',
    'does tattoo removal leave a scar',
    'tattoo removal in Bangalore',
  ],

  quickAnswer:
    'Laser tattoo removal uses very short laser pulses to break ink into fragments that the body clears. It takes many sessions, often five to ten and sometimes more, spaced six to eight weeks apart. Black ink responds best. Green, yellow and skin-coloured inks are harder. On brown skin the main risks are pale or dark patches and scarring.',

  keyFacts: [
    ['Sessions', 'Often 5 to 10; some tattoos need more'],
    ['Gap between sessions', '6 to 8 weeks'],
    ['Easiest ink', 'Black and dark blue'],
    ['Hardest ink', 'Green, yellow, white and skin-coloured'],
    ['Not done', 'In pregnancy or while breastfeeding'],
  ],

  sections: [
    {
      heading: 'How it works',
      paragraphs: [
        'Tattoo ink sits in the deeper layer of the skin in particles too large for the body to remove. A Q-switched or picosecond laser delivers energy in an extremely short pulse that shatters the particles without cutting the skin.',
        'Over the following weeks the immune system carries the fragments away. Each session clears a little more, which is why the gaps between sessions matter as much as the sessions.',
      ],
    },
    {
      heading: 'Which laser for which ink',
      table: {
        caption: 'Tattoo ink colours and the laser wavelengths used for them',
        columns: ['Ink colour', 'Laser wavelength usually used', 'On Indian skin'],
        rows: [
          ['Black and dark blue', '1064 nm Nd:YAG', 'The wavelength least absorbed by skin pigment, so the one with the widest safety margin on brown skin'],
          ['Red, orange and brown', '532 nm Nd:YAG', 'Absorbed more by skin pigment. Higher chance of a pale or dark patch'],
          ['Green and sky blue', '755 nm alexandrite, 694 nm ruby, or a picosecond laser', 'Harder to clear. Pale patches are more likely on darker skin'],
          ['White, skin-coloured and some cosmetic tattoos', 'A test spot first', 'Can turn dark or black when hit by the laser'],
        ],
        note: 'Most multicoloured tattoos need more than one wavelength.',
      },
    },
    {
      heading: 'How many sessions, and why it varies',
      paragraphs: [
        'A typical course is five to ten sessions, six to eight weeks apart, and some tattoos need more. Nobody can give an exact number at the first visit.',
        'Complete removal is not always possible, particularly with multicoloured tattoos and on darker skin. For some tattoos, significant fading is the realistic aim.',
      ],
      bullets: [
        'Colour: black clears fastest, greens and yellows slowest.',
        'Amount and depth of ink: professional tattoos hold more ink than amateur ones.',
        'Location: tattoos far from the heart, such as on the ankle, tend to clear more slowly.',
        'Layering: a cover-up over an older tattoo means two tattoos to remove.',
        'Skin colour: darker skin is treated at gentler settings, which can mean more sessions.',
      ],
    },
    {
      heading: 'What a session feels like',
      paragraphs: [
        'Most people find it more uncomfortable than having the tattoo done, though each session is short. Numbing cream, cooling or a local anaesthetic injection is used.',
        'The treated skin turns white for a few minutes, then becomes red and swollen. Blisters and crusts are common in the following days and are part of healing.',
      ],
    },
    {
      heading: 'Aftercare',
      bullets: [
        'Keep the area clean and apply the ointment you are given for the first few days.',
        'Moisturise and keep it covered until the skin has healed.',
        'Do not pop blisters or pick crusts. That is how scars form.',
        'Protect the area from the sun between sessions.',
        'Contact the clinic about increasing redness, pain, swelling or pus.',
        'Keep every appointment. Each session removes more ink.',
      ],
    },
    {
      heading: 'Risks on brown skin',
      bullets: [
        'Pale patches where the laser has affected skin pigment. Most recover over months; some persist.',
        'Dark patches, which usually fade with time and sun protection.',
        'A change in skin texture, or a scar, more likely after picking or infection.',
        'Darkening of cosmetic or skin-coloured ink.',
        'An allergic reaction as ink is released, mostly with red ink.',
      ],
    },
    {
      heading: 'Who should wait',
      bullets: [
        'Women who are pregnant or breastfeeding.',
        'Anyone with a weakened immune system. The body needs it to clear the ink.',
        'Anyone with a tan, an infection or a rash on the area.',
        'People who form keloids should discuss the risk first.',
      ],
    },
    {
      heading: 'What not to try',
      paragraphs: [
        'Tattoo removal creams, salt scrubs and acids sold online do not reach the ink and can burn or scar. Removal by someone without medical training carries a higher rate of scarring, burns and changes in skin texture.',
      ],
    },
  ],

  faqs: [
    {
      question: 'How many sessions does tattoo removal take?',
      answer:
        'Often five to ten, and some tattoos need more. The number depends on the ink colours, how much ink there is, where the tattoo is and your skin colour.',
    },
    {
      question: 'How far apart are tattoo removal sessions?',
      answer:
        'Usually six to eight weeks. The gap lets the skin heal and gives the body time to clear the shattered ink.',
    },
    {
      question: 'Does laser tattoo removal hurt?',
      answer:
        'Yes, more than most laser treatments. People compare it to a rubber band snapping repeatedly against the skin. Numbing cream, cooling or a local anaesthetic makes it manageable.',
    },
    {
      question: 'Can a tattoo be removed completely?',
      answer:
        'Many black tattoos can be cleared or nearly cleared. Complete removal is not always possible, especially with multicoloured tattoos and on darker skin, where a faint shadow may remain.',
    },
    {
      question: 'Which tattoo colours are hardest to remove?',
      answer:
        'Green, light blue and yellow are the hardest. White and skin-coloured inks can darken when treated. Black is the easiest.',
    },
    {
      question: 'Will tattoo removal leave a scar?',
      answer:
        'Scarring is uncommon when the right laser is used and the skin is cared for afterwards. Picking blisters or crusts, infection and treatment by untrained operators raise the risk.',
    },
    {
      question: 'Is laser tattoo removal safe on Indian skin?',
      answer:
        'Yes, with care. The 1064 nm wavelength used for black ink has the widest safety margin on brown skin. Coloured inks need wavelengths that also affect skin pigment, so pale or dark patches are more likely.',
    },
    {
      question: 'Q-switched or picosecond laser: which is better for tattoos?',
      answer:
        "Both work. Picosecond lasers may clear some inks, mainly black and blue, in fewer sessions, but the evidence for a clear advantage is limited. The operator's skill matters more than the label.",
    },
    {
      question: 'Can eyebrow tattoos or permanent make-up be removed?',
      answer:
        'Sometimes, with caution. Cosmetic inks can turn dark or black when treated, so a small test spot is done first.',
    },
    {
      question: 'Do tattoo removal creams work?',
      answer:
        'No. They cannot reach ink in the deeper skin, and the acids in some of them cause burns and scars.',
    },
    {
      question: 'Why can a tattoo not be removed in one session?',
      answer:
        'Each pulse can only shatter some of the ink, and the body needs weeks to carry the fragments away. Doing too much at once injures the skin.',
    },
    {
      question: 'Is blistering after tattoo removal normal?',
      answer:
        'Yes. Blisters and crusts are common in the first days. Leave them intact, keep the area clean and covered, and contact the clinic if redness, pain or pus increases.',
    },
    {
      question: 'Can I fade a tattoo for a cover-up instead of removing it?',
      answer:
        'Yes. A few sessions to lighten a tattoo give a tattoo artist more freedom for a cover-up, and take less time than full removal.',
    },
    {
      question: 'Can I have tattoo removal while pregnant or breastfeeding?',
      answer: 'No. It is postponed until afterwards.',
    },
    {
      question: 'How much does tattoo removal cost in Bangalore?',
      answer:
        'It is charged per session, and the price depends on the size and colours of the tattoo. Ask for the price per session and an honest range for the number of sessions. Nobody can promise an exact number.',
    },
  ],

  references: [
    {
      label: 'American Academy of Dermatology: Laser tattoo removal',
      url: 'https://www.aad.org/public/cosmetic/hair-removal/laser-tattoo-removal',
    },
    {
      label: 'Review of laser tattoo removal: Q-switched and picosecond lasers, ink colour and skin type (J Cutan Aesthet Surg, 2015)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4411606',
    },
    {
      label: 'UCSF Health: Laser tattoo removal',
      url: 'https://www.ucsfhealth.org/treatments/laser-tattoo-removal',
    },
    {
      label: 'Picosecond lasers for tattoo removal: a systematic review (Lasers Med Sci, 2016)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27311768/',
    },
    {
      label: 'Cosmetic tattoo ink darkening: a complication of Q-switched and pulsed-laser treatment (Arch Dermatol, 1993)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/8352605/',
    },
  ],

  treatmentPaths: [
    '/treatments/laser/q-switched-laser/',
    '/blog/which-laser-is-safe-for-indian-skin/',
    '/blog/what-to-ask-before-laser-treatment/',
  ],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: null,
  lastReviewed: null,
  live: false,
  confirm: [
    'Does the clinic remove tattoos? The website lists a Q-switched laser for pigmentation but not tattoo removal.',
    'Which wavelengths does the clinic laser have: 1064 nm only, or 532 nm as well? If only 1064 nm, say that coloured tattoos are referred.',
    'How does the clinic numb the area?',
    "The clinic's own aftercare instructions, to replace the general list.",
    'Fee per session by tattoo size.',
  ],
};
