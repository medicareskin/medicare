/**
 * Kannada clinic page: DRAFT translation.
 *
 * The footer already shows the clinic's name in Kannada, the doctor consults
 * in Kannada, and no page is written in it. One factual page (who, where,
 * when, how much, how to book) covers Kannada searches and voice queries.
 *
 * This is a machine-drafted translation of facts already on the English
 * site. A Kannada speaker at the clinic must read every line before it goes
 * live, including the spelling of the doctor's name. Keep '/kn/' at
 * `live: false` in lib/content/registry.ts until that is done.
 *
 * The fee and phone number are read from lib/clinic.ts in the page file, so
 * they cannot drift from the English site. The hours sentence below is
 * written out in Kannada: edit it by hand if the clinic's hours change.
 */

export const kn = {
  /** true only after a Kannada speaker at the clinic has read every line. */
  live: false,
  title: 'ಯಲಚೇನಹಳ್ಳಿಯಲ್ಲಿ ಚರ್ಮರೋಗ ತಜ್ಞರು',
  description:
    'ಯಲಚೇನಹಳ್ಳಿ ಮೆಟ್ರೋ ಹತ್ತಿರ, ಕನಕಪುರ ರಸ್ತೆಯಲ್ಲಿರುವ ಮೆಡಿಕೇರ್ ಚರ್ಮ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ ಕ್ಲಿನಿಕ್. ಚರ್ಮ, ಕೂದಲು ಮತ್ತು ಉಗುರಿನ ಸಮಸ್ಯೆಗಳಿಗೆ ಡಾ. ಸುಜಯ್ ಎಂ ಅವರಿಂದ ಚಿಕಿತ್ಸೆ.',

  h1: 'ಮೆಡಿಕೇರ್ ಚರ್ಮ ಮತ್ತು ಕಾಸ್ಮೆಟಿಕ್ ಕ್ಲಿನಿಕ್',
  // CONFIRM the Kannada spelling of the doctor's name.
  doctorName: 'ಡಾ. ಸುಜಯ್ ಎಂ',
  lead: 'ಚರ್ಮ, ಕೂದಲು ಮತ್ತು ಉಗುರಿನ ಸಮಸ್ಯೆಗಳಿಗೆ ಡಾ. ಸುಜಯ್ ಎಂ (MBBS, DDVL) ಅವರಿಂದ ಚಿಕಿತ್ಸೆ. ಪ್ರತಿ ಚಿಕಿತ್ಸೆಯೂ ಸಮಾಲೋಚನೆ ಮತ್ತು ಲಿಖಿತ ಯೋಜನೆಯೊಂದಿಗೆ ಆರಂಭವಾಗುತ್ತದೆ.',

  addressHeading: 'ವಿಳಾಸ',
  address:
    '30/3, 2ನೇ ಮುಖ್ಯ ರಸ್ತೆ, 2ನೇ ಅಡ್ಡ ರಸ್ತೆ, ಜ್ಯೋತಿ ಲೇಔಟ್, ಯಲಚೇನಹಳ್ಳಿ, ಕನಕಪುರ ಮುಖ್ಯ ರಸ್ತೆ, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ 560078',
  landmark:
    'ಯಲಚೇನಹಳ್ಳಿ ಮೆಟ್ರೋ ನಿಲ್ದಾಣದಿಂದ (ಹಸಿರು ಮಾರ್ಗ) ಸುಮಾರು 2 ನಿಮಿಷದ ನಡಿಗೆ. ಜ್ಯೋತಿ ಕೇಂದ್ರೀಯ ವಿದ್ಯಾಲಯದ ಹಿಂಬದಿ ಗೇಟ್ ಹತ್ತಿರ.',
  directionsLabel: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ ನೋಡಿ',

  hoursHeading: 'ಸಮಯ',
  hours: 'ಸೋಮವಾರದಿಂದ ಶನಿವಾರದವರೆಗೆ: ಬೆಳಿಗ್ಗೆ 10 ರಿಂದ ಸಂಜೆ 6 ರವರೆಗೆ. ಭಾನುವಾರ ರಜೆ.',

  feeHeading: 'ಸಮಾಲೋಚನೆ ಶುಲ್ಕ',
  /** {fee} is replaced with the rupee amount from lib/clinic.ts */
  fee: 'ಸಮಾಲೋಚನೆ ಶುಲ್ಕ ₹{fee}. ಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳು ಮತ್ತು ಔಷಧಿಗಳ ವೆಚ್ಚ ಪ್ರತ್ಯೇಕ. ವೆಚ್ಚವನ್ನು ಮೊದಲೇ ಲಿಖಿತವಾಗಿ ತಿಳಿಸಲಾಗುತ್ತದೆ.',

  bookingHeading: 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್',
  booking: 'ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ. ನಾವು ಕರೆ ಮಾಡಿ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.',
  callLabel: 'ಕರೆ ಮಾಡಿ',
  whatsappLabel: 'ವಾಟ್ಸಾಪ್',

  languagesHeading: 'ಭಾಷೆಗಳು',
  languages: 'ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಮಾತನಾಡಬಹುದು.',

  treatmentsHeading: 'ಚಿಕಿತ್ಸೆಗಳು',
  treatmentsNote: 'ಚಿಕಿತ್ಸೆಯ ವಿವರಗಳ ಪುಟಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ.',
  treatments: [
    { label: 'ಮೊಡವೆ', path: '/treatments/skin/acne-treatment/' },
    { label: 'ಮೊಡವೆ ಕಲೆಗಳು', path: '/treatments/skin/acne-scar-treatment/' },
    { label: 'ಕಪ್ಪು ಕಲೆಗಳು ಮತ್ತು ಮೆಲಾಸ್ಮಾ', path: '/treatments/skin/pigmentation-treatment/' },
    { label: 'ಚರ್ಮದ ಅಲರ್ಜಿ ಮತ್ತು ತುರಿಕೆ', path: '/treatments/medical-dermatology/skin-allergies/' },
    { label: 'ಇಸುಬು (ಎಕ್ಸಿಮಾ)', path: '/treatments/medical-dermatology/eczema/' },
    { label: 'ತೊನ್ನು (ವಿಟಿಲಿಗೊ)', path: '/treatments/medical-dermatology/vitiligo/' },
    { label: 'ಶಿಲೀಂಧ್ರ ಸೋಂಕು', path: '/treatments/medical-dermatology/fungal-infections/' },
    { label: 'ಕೂದಲು ಉದುರುವಿಕೆ', path: '/treatments/hair/hair-loss-treatment/' },
    { label: 'ತಲೆಹೊಟ್ಟು ಮತ್ತು ತಲೆ ತುರಿಕೆ', path: '/treatments/hair/dandruff-scalp/' },
    { label: 'ಲೇಸರ್ ಮೂಲಕ ಅನಗತ್ಯ ಕೂದಲು ನಿವಾರಣೆ', path: '/treatments/laser/laser-hair-reduction/' },
  ],

  registration: 'ಕರ್ನಾಟಕ ವೈದ್ಯಕೀಯ ಪರಿಷತ್ತು ನೋಂದಣಿ ಸಂಖ್ಯೆ',
  disclaimer:
    'ಈ ಪುಟದ ಮಾಹಿತಿ ಸಾಮಾನ್ಯ ತಿಳುವಳಿಕೆಗಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯರ ಪರೀಕ್ಷೆಗೆ ಬದಲಿಯಲ್ಲ.',
  englishLink: 'English',
};
