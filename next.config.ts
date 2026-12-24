import type { NextConfig } from 'next';


// Fix Kit (9 Dec 2026) page-plan URLs -> existing canonical routes, so links written
// from the kit's page plan (Google Business Profile, Ads, directories) never 404.
const FIX_KIT_REDIRECTS: [string, string][] = [
  ['/dr-sujay-m', '/doctors/dr-sujay-m/'],
  ['/skin-allergy-treatment', '/treatments/medical-dermatology/skin-allergies/'],
  ['/pigmentation-treatment', '/treatments/skin/pigmentation-treatment/'],
  ['/acne-treatment', '/treatments/skin/acne-treatment/'],
  ['/acne-scar-treatment', '/treatments/skin/acne-scar-treatment/'],
  ['/hair-fall-treatment', '/treatments/hair/hair-loss-treatment/'],
  ['/laser-hair-reduction', '/treatments/laser/laser-hair-reduction/'],
  ['/fungal-infection-treatment', '/treatments/medical-dermatology/fungal-infections/'],
  ['/dandruff-scalp-treatment', '/treatments/hair/dandruff-scalp/'],
  ['/wart-skin-tag-mole-removal', '/treatments/medical-dermatology/mole-evaluation/'],
  ['/vitiligo-treatment', '/treatments/medical-dermatology/vitiligo/'],
  ['/eczema-treatment', '/treatments/medical-dermatology/eczema/'],
  ['/chemical-peels', '/treatments/skin/chemical-peels/'],
  ['/skin-tightening-hifu-rf', '/fees/#hifu-rf'],
];

// Files in src/pages belong to the old Vite app, but Next.js also publishes them as routes.
// Send those URLs to the real pages so outdated copy is never served or indexed.
const LEGACY_PAGE_REDIRECTS: [string, string][] = [
  // The cost calculator had no approved prices to show; fees and sessions are on /fees/.
  ['/treatment-cost-guide', '/fees/'],
  ['/AboutDoctorPage', '/doctors/dr-sujay-m/'],
  ['/AboutUsPage', '/about/'],
  ['/AllTreatmentsPage', '/treatments/'],
  ['/BlogPage', '/blog/'],
  ['/BookAppointmentPage', '/book-appointment/'],
  ['/ContactPage', '/contact/'],
  ['/CosmeticTreatmentsPage', '/treatments/'],
  ['/FaqsPage', '/faqs/'],
  ['/GalleryPage', '/about/'],
  ['/HairConcernLandingPage', '/treatments/hair/hair-loss-treatment/'],
  ['/HairTreatmentsPage', '/treatments/'],
  ['/HydraFacialTreatmentPage', '/treatments/aesthetics/hydrafacial/'],
  ['/LaserTreatmentsPage', '/treatments/'],
  ['/LegalPage', '/terms/'],
  ['/LocalSeoPage', '/locations/yelachenahalli/'],
  ['/PatientReviewsPage', '/'],
  ['/QSwitchedLaserTreatmentPage', '/treatments/laser/q-switched-laser/'],
  ['/SeoAuditReportPage', '/'],
  ['/SkinTreatmentsPage', '/treatments/'],
  ['/TreatmentDetailPage', '/treatments/'],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Canonicals, sitemap and internal links all end in '/'; serve exactly those URLs.
  trailingSlash: true,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // medicareskin.com is the main site: when the .in domain points at this deployment,
      // every URL moves to the same path on .com (kit B, correction 16).
      ...[['/', '/'], ['/:path+', '/:path+/']].map(([source, to]) => ({
        source,
        has: [{ type: 'host' as const, value: '(?:www\\.)?medicareskin\\.in' }],
        destination: `https://www.medicareskin.com${to}`,
        permanent: true,
      })),
      // One host only: medicareskin.com (no www) moves to www, the host in the sitemap and canonicals.
      ...[['/', '/'], ['/:path+', '/:path+/']].map(([source, to]) => ({
        source,
        has: [{ type: 'host' as const, value: 'medicareskin\\.com' }],
        destination: `https://www.medicareskin.com${to}`,
        permanent: true,
      })),
      ...[...FIX_KIT_REDIRECTS, ...LEGACY_PAGE_REDIRECTS].flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `${from}/`, destination: to, permanent: true },
      ]),
      // Legacy .com & .in URL migrations to official canonical paths (P0-04)
      {
        source: '/q-switched-laser-melasma-pigmentation-bangalore',
        destination: '/treatments/laser/q-switched-laser/',
        permanent: true,
      },
      {
        source: '/q-switched-laser-melasma-pigmentation-bangalore/',
        destination: '/treatments/laser/q-switched-laser/',
        permanent: true,
      },
      {
        source: '/hydrafacial-bangalore',
        destination: '/treatments/aesthetics/hydrafacial/',
        permanent: true,
      },
      {
        source: '/hydrafacial-bangalore/',
        destination: '/treatments/aesthetics/hydrafacial/',
        permanent: true,
      },
      {
        source: '/laser-hair-removal',
        destination: '/treatments/laser/laser-hair-reduction/',
        permanent: true,
      },
      {
        source: '/laser-hair-removal/',
        destination: '/treatments/laser/laser-hair-reduction/',
        permanent: true,
      },
      {
        source: '/prp-hair',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/prp-hair/',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/gfc-hair',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/gfc-hair/',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/growth-factor-therapy',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/growth-factor-therapy/',
        destination: '/treatments/hair/prp-gfc/',
        permanent: true,
      },
      {
        source: '/about-doctor',
        destination: '/doctors/dr-sujay-m/',
        permanent: true,
      },
      {
        source: '/about-doctor/',
        destination: '/doctors/dr-sujay-m/',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about/',
        permanent: true,
      },
      {
        source: '/about-us/',
        destination: '/about/',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact/',
        permanent: true,
      },
      {
        source: '/contact-us/',
        destination: '/contact/',
        permanent: true,
      },
      {
        source: '/book-appointment-online',
        destination: '/book-appointment/',
        permanent: true,
      },
      {
        source: '/book-appointment-online/',
        destination: '/book-appointment/',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/faqs/',
        permanent: true,
      },
      {
        source: '/faq/',
        destination: '/faqs/',
        permanent: true,
      },
      {
        source: '/medical-editorial-policy',
        destination: '/editorial-policy/',
        permanent: true,
      },
      {
        source: '/medical-editorial-policy/',
        destination: '/editorial-policy/',
        permanent: true,
      },
      {
        source: '/treatments/skin/vitiligo-treatment',
        destination: '/treatments/medical-dermatology/vitiligo/',
        permanent: true,
      },
      {
        source: '/treatments/skin/vitiligo-treatment/',
        destination: '/treatments/medical-dermatology/vitiligo/',
        permanent: true,
      },
      {
        source: '/treatments/skin/skin-tightening-rf',
        destination: '/fees/#hifu-rf',
        permanent: true,
      },
      {
        source: '/treatments/skin/skin-tightening-rf/',
        destination: '/fees/#hifu-rf',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privacy-policy/',
        permanent: true,
      },
      {
        source: '/privacy/',
        destination: '/privacy-policy/',
        permanent: true,
      },
      {
        source: '/treatments/aesthetics/chemical-peels',
        destination: '/treatments/skin/chemical-peels/',
        permanent: true,
      },
      {
        source: '/treatments/aesthetics/chemical-peels/',
        destination: '/treatments/skin/chemical-peels/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
