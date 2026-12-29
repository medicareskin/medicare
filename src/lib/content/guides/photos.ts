/** Illustrative photographs (not patients, not results), one per guide. */
const PHOTOS: Record<string, string> = {
  'which-laser-is-safe-for-indian-skin': 'imageye___-_imgi_12_Laser-Hair-Removal.webp',
  'laser-hair-reduction-sessions-cost-preparation': 'laser_arm_treatment.jpg',
  'co2-laser-vs-mnrf-acne-scars': 'acne_scar_treatment_new.jpg',
  'laser-toning-for-melasma': 'q_switched_procedure.jpg',
  'hifu-rf-mnrf-skin-tightening': 'glass_skin_radiance.jpg',
  'which-chemical-peel-for-which-problem': 'medical_peel_glow.jpg',
  'microneedling-clinic-vs-derma-roller': 'radiant_skin_model.jpg',
  'hormonal-cystic-acne-adults': 'card_acne_pimples.jpg',
  'hair-fall-minoxidil-finasteride-prp': 'cat_hair_care.jpg',
  'eczema-psoriasis-or-fungal-infection': 'melasma_consultation_new.jpg',
  'downtime-pain-aftercare-by-procedure': 'hydrafacial_procedure.jpg',
  'what-to-ask-before-laser-treatment': 'hero_skin_clinic_woman.jpg',
  'botox-for-wrinkles-what-to-expect': 'imageye___-_imgi_8_Botox-and-Fillers-1.webp',
  'dermal-fillers-uses-risks-safety': 'poreless_glass_skin_glow.jpg',
  'skin-boosters-profhilo-polynucleotides': 'radiant_skin_glow.jpg',
  'glutathione-for-skin-lightening-evidence': 'cat_skin_care.jpg',
  'laser-tattoo-removal-sessions-risks': 'slide_laser_new.jpg',
  'carbon-laser-peel-what-it-does': 'luxury_indian_skin_model.png',
  'ipl-photofacial-indian-skin': 'hero_clear_skin_radiance.jpg',
};

export const guidePhoto = (slug: string) => `/images/${PHOTOS[slug] ?? 'cat_skin_care.jpg'}`;
