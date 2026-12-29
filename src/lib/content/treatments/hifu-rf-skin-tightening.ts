/**
 * DRAFT. Not for publication as it stands.
 *
 * The homepage advertises "HIFU and RF skin tightening" and links it to a
 * fees anchor because no page exists. This file is the missing page.
 *
 * How it was written: sessions, repeat interval and downtime are copied from
 * the clinic's own homepage. Everything else is general patient information
 * drafted with an AI tool and checked against the AAD page listed under
 * `references`. It says nothing about this clinic's devices, because the
 * site names none.
 *
 * Before publishing:
 *  1. Dr. Sujay rewrites or corrects the text and answers every item in
 *     `confirm`, then empties that array.
 *  2. Set `lastReviewed` to the review date.
 *  3. If AI-drafted wording remains, leave `aiAssisted: true` so the page
 *     carries the disclosure (NMC guideline, clause 7.2).
 *  4. Set `live: true` for this path in this file and change
 *     the HIFU row's `path` in lib/content/fees.ts.
 */

import type { TreatmentContent } from './types';

export const hifuRf: TreatmentContent = {
  path: '/treatments/aesthetics/hifu-rf-skin-tightening/',
  title: 'HIFU and RF Skin Tightening, Bengaluru',
  h1: 'HIFU and RF skin tightening',
  description:
    'Non-surgical skin tightening with HIFU and radiofrequency for early sagging of the face and neck. Sessions, recovery and risks, near Yelachenahalli Metro.',
  kind: 'procedure',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/treatments/' },
    { name: 'HIFU and RF skin tightening', path: '/treatments/aesthetics/hifu-rf-skin-tightening/' },
  ],

  directAnswer:
    'HIFU (high-intensity focused ultrasound) and radiofrequency (RF) are non-surgical treatments that heat the deeper layers of the skin to firm early sagging of the face and neck. Most people have one HIFU session. Tightening builds gradually over two to three months and is modest. It suits mild to moderate laxity and does not replace surgery.',

  sections: [
    {
      heading: 'How HIFU and RF work',
      paragraphs: [
        'HIFU focuses ultrasound energy at set depths beneath the surface, creating small points of heat. RF passes radiofrequency energy through the skin to warm the deeper layer more evenly. In both, the heat prompts the skin to form new collagen over the following weeks.',
        'The surface of the skin is not cut. Which treatment is used, alone or together, depends on the thickness of your skin, the area and how much laxity there is. That is decided after examination.',
      ],
    },
    {
      heading: 'Who it suits, and who it does not',
      paragraphs: [
        'It suits early jowls and mild loosening of the lower face, neck or brow in people who want modest tightening without surgery. Marked sagging with a lot of loose skin responds poorly; a surgical opinion is the honest advice there.',
        'Tell the doctor before treatment if any of these apply:',
      ],
      bullets: [
        'You are pregnant.',
        'You have a pacemaker, another implanted electronic device, or metal implants in the area.',
        'You have active acne, an infection, a cold sore or an open wound in the area.',
        'You have had fillers or threads in the area.',
        'You tend to form keloids or heal with dark marks.',
      ],
    },
    {
      heading: 'What happens at a session',
      paragraphs: [
        'The area is cleaned and marked, gel is applied, and the handpiece is moved across the skin in passes. You feel heat and brief prickling, usually strongest along the jawline. The settings can be lowered if it is too uncomfortable.',
      ],
    },
    {
      heading: 'Recovery and results',
      paragraphs: [
        'Mild redness or tenderness can last a few days. Tightening is not immediate: it develops over two to three months as collagen forms.',
        'Usually one session is planned, repeated after about a year if needed. Results vary from person to person and cannot be guaranteed.',
      ],
    },
    {
      heading: 'Risks',
      paragraphs: [
        'Redness, swelling, tenderness and tingling are common and settle on their own. Bruising, welts, temporary numbness and small burns are less common. A burn can leave a dark mark on Indian skin, which is why settings are chosen conservatively after examination.',
      ],
    },
    {
      heading: 'Fee',
      paragraphs: [
        'The fee depends on the area treated and whether HIFU, RF or both are used. You are given the fee in writing after examination, before any treatment starts.',
      ],
    },
  ],

  faqs: [
    {
      question: 'How many sessions of HIFU will I need?',
      answer: 'Usually one. If needed, it is repeated after about a year.',
    },
    {
      question: 'When will I see a result?',
      answer:
        'Gradually. Tightening builds over two to three months as new collagen forms, and the change is modest.',
    },
    {
      question: 'Is HIFU painful?',
      answer:
        'It is uncomfortable for most people rather than painful. You feel heat and brief prickling, strongest along the jawline, and the settings can be lowered.',
    },
    {
      question: 'Is it safe for Indian skin?',
      answer:
        'In general, yes. HIFU and RF do not target skin pigment, so they can be used on darker skin tones. A burn can still leave a dark mark, so settings are chosen after examination.',
    },
    {
      question: 'Can HIFU replace a facelift?',
      answer:
        'No. It firms early sagging. Marked laxity with loose skin needs a surgical opinion.',
    },
  ],

  references: [
    {
      label: 'American Academy of Dermatology: Many ways to firm sagging skin',
      url: 'https://www.aad.org/public/cosmetic/younger-looking/firm-sagging-skin',
    },
  ],

  lastReviewed: '2026-12-29',
  live: false,
  aiAssisted: true,

  confirm: [
    'Are both HIFU and RF available at the clinic? Name the device(s) and model(s).',
    'Who performs the session: Dr. Sujay, or trained staff under supervision?',
    'How long does a full-face and neck session take?',
    'Is numbing cream used?',
    'Fee range per session, and what moves it. Enter it in lib/content/fees.ts.',
    'Does the doctor agree with "two to three months" for visible tightening and "about a year" for a repeat?',
    'Any contraindication the clinic applies that is missing from the list.',
    'Add one or two more references the doctor trusts, with links.',
  ],
};
