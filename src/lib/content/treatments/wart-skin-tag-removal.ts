/**
 * DRAFT. Not for publication as it stands.
 *
 * The homepage lists "Warts, skin tags and moles: examined first, then
 * removed in the clinic" and links it to the mole evaluation page. Removal
 * has no page of its own. This file is that page.
 *
 * How it was written: general patient information drafted with an AI tool
 * and checked against the DermNet and AAD pages under `references`. It names
 * no method as available at this clinic, because the site names none.
 *
 * Before publishing, follow the same four steps as in
 * hifu-rf-skin-tightening.ts.
 */

import type { TreatmentContent } from './types';

export const wartSkinTag: TreatmentContent = {
  path: '/treatments/medical-dermatology/wart-skin-tag-removal/',
  title: 'Wart and Skin Tag Removal in Bengaluru',
  h1: 'Wart, skin tag and mole removal',
  description:
    'Warts, skin tags and moles are examined first, then removed in the clinic where suitable. Methods, healing and risks, near Yelachenahalli Metro, Bengaluru.',
  kind: 'procedure',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Treatments', path: '/treatments/' },
    { name: 'Wart, skin tag and mole removal', path: '/treatments/medical-dermatology/wart-skin-tag-removal/' },
  ],

  directAnswer:
    'Warts, skin tags and most moles are harmless, and each is removed in a different way. The growth is examined first to confirm what it is. Warts usually need treatment over several visits, skin tags are removed in one, and a mole that has changed is assessed before any decision to remove it.',

  sections: [
    {
      heading: 'Why the growth is examined first',
      paragraphs: [
        'Several growths look alike. A wart, a skin tag, a seborrhoeic keratosis and a mole can be hard to tell apart without a trained eye, and the right treatment differs for each.',
        'A mole that has changed in size, shape or colour, or that itches or bleeds, is assessed before removal. Where there is any doubt, the tissue is sent for laboratory examination.',
      ],
    },
    {
      heading: 'Warts',
      paragraphs: [
        'Warts are caused by the human papillomavirus infecting the skin. They spread by direct contact and by scratching or picking. Many clear on their own, especially in children, so treatment is a choice rather than a necessity.',
        'The usual treatments are salicylic acid paint applied at home, freezing with liquid nitrogen, and removal with an electrical instrument under local anaesthetic. Freezing is repeated every few weeks. Warts can return after any treatment.',
      ],
    },
    {
      heading: 'Skin tags',
      paragraphs: [
        'Skin tags are soft, harmless growths on a narrow stalk, most often on the neck, in the armpits and in the groin. They are removed when they catch on clothing or jewellery, bleed, or bother you.',
        'They are snipped off, frozen, or removed with an electrical instrument. Small tags take seconds each; larger ones are numbed first. One visit is usually enough.',
      ],
    },
    {
      heading: 'Moles',
      paragraphs: [
        'Most moles are harmless and need no treatment. See a doctor about a mole that changes, itches, bleeds, or looks different from your other moles.',
        'A mole is always examined before removal is discussed. The method, and whether the tissue is tested, is decided after that examination.',
      ],
    },
    {
      heading: 'Healing and risks',
      paragraphs: [
        'A small scab or blister forms and falls away as the skin heals. Keep the area clean and dry, and do not pick at it.',
        'A pale or dark mark can be left behind, more often on darker skin. Dark marks usually fade over months; a pale mark after deep freezing can be permanent. A small scar and infection are uncommon.',
      ],
    },
    {
      heading: 'What not to do at home',
      paragraphs: [
        'Do not cut, tie off or burn a growth at home, and do not use wart paint on a skin tag or a mole. Bleeding, infection and scarring are common results, and a growth that needed testing is lost.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Do warts come back after removal?',
      answer:
        'They can. The virus may remain in nearby skin, so a wart can return in the same place or close by, and treatment is repeated if it does.',
    },
    {
      question: 'Are warts contagious?',
      answer:
        'Yes. They spread by skin contact and by scratching or shaving over them. Avoid picking at a wart, and do not share towels or razors.',
    },
    {
      question: 'Is skin tag removal painful?',
      answer:
        'Briefly. Small tags are removed in seconds with a sharp pinch; larger ones are numbed first.',
    },
    {
      question: 'Will removal leave a scar?',
      answer:
        'Most areas heal with a faint mark or none. A pale or dark mark is possible, more so on darker skin, and a small scar is uncommon.',
    },
    {
      question: 'Can a mole be removed for cosmetic reasons?',
      answer:
        'Often, yes, after it has been examined. A mole with any worrying feature is tested rather than simply removed.',
    },
  ],

  references: [
    { label: 'DermNet: Viral wart', url: 'https://dermnetnz.org/topics/viral-wart' },
    { label: 'DermNet: Skin tag', url: 'https://dermnetnz.org/topics/skin-tag' },
    {
      label: 'American Academy of Dermatology: Skin tags',
      url: 'https://www.aad.org/public/diseases/a-z/skin-tags',
    },
  ],

  lastReviewed: '2026-12-29',
  live: false,
  aiAssisted: true,

  confirm: [
    'Which removal methods does the clinic offer: liquid nitrogen freezing, electrocautery, radiofrequency, snip excision?',
    'Is removed tissue sent for histopathology, and when?',
    'How often is freezing repeated at the clinic, and for how many visits on average?',
    'Typical healing time the doctor tells patients.',
    'Fee per lesion or per session. Add a row in lib/content/fees.ts.',
    'Does the clinic treat warts in children, and genital warts? If not, say where it refers.',
    'Should this page replace the homepage link that now points to mole evaluation?',
  ],
};
