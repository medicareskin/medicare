const STREET = "30/3, 2nd Main, 2nd Cross, Jyothi Layout, near Yelachenahalli Metro Station, Kanakapura Main Road";
export const site = {
  name: "Medicare Skin & Cosmetic Clinic",
  shortName: "Medicare Skin",
  url: "https://www.medicareskin.com",
  phoneDisplay: "+91 92428 55707",
  phoneE164: "+919242855707",
  whatsappNumber: "919242855707",
  email: "medicareskin.cosmeticclinic@gmail.com",
  streetAddress: STREET,
  address: `${STREET}, Bengaluru 560078`,
  addressShort: "Jyothi Layout, near Yelachenahalli Metro Station, Bengaluru 560078",
  doctor: "Dr. (Mrs.) Sujay M",
  qualification: "MBBS, DDVL",
  mapSearch: "Medicare Skin Cosmetic Clinic Jyothi Layout Yelachenahalli Bengaluru",
  whatsappDirectUrl: "https://wa.me/919242855707",
  googleReviewsUrl: "https://www.google.com/maps?cid=13339308734151430524",
  instagramUrl: "https://www.instagram.com/medicareskinclinic/",
  mapsDirectUrl: "https://maps.app.goo.gl/TTGt4iiiH5ijTBiE7?g_st=ac",
  kmcRegistration: "63284 (Karnataka Medical Council)",
  reviewTimestamp: "2026-12-08T15:55:00+05:30",
} as const;
export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
export const mapUrl = site.mapsDirectUrl;
export const mapEmbedUrl = `https://maps.google.com/maps?f=q&source=s_q&hl=en&geocode=&q=${encodeURIComponent(site.mapSearch)}&output=embed`;
/**
 * Search engines may index the Vercel production deployment only. Previews and local
 * builds stay noindex. Set NEXT_PUBLIC_ALLOW_INDEXING=false to switch production off.
 */
export const indexingEnabled = () =>
  process.env.VERCEL_ENV === 'production' &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false' &&
  (process.env.NEXT_PUBLIC_SITE_URL || site.url) === site.url;
export const medicalReviewApproved = process.env.NEXT_PUBLIC_CONTENT_APPROVED === 'true';
