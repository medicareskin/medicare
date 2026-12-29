/**
 * Additions for next.config.ts. Merge into the existing config; do not
 * replace it.
 *
 *   import { redirectsToAdd, securityHeaders } from './snippets/next.config.additions';
 *
 *   const nextConfig: NextConfig = {
 *     ...existing,
 *     async headers() {
 *       return [{ source: '/:path*', headers: securityHeaders }];
 *     },
 *     async redirects() {
 *       return [...existingRedirects, ...redirectsToAdd];
 *     },
 *   };
 *
 * FIRST run `curl -sI https://www.medicareskin.com/` (CHECKS.md, step 4).
 * Add only the headers that are missing. Vercel already sends HSTS on
 * custom domains; sending a header twice helps nobody.
 */

/**
 * Starter Content-Security-Policy, in REPORT-ONLY mode.
 *
 * Report-only cannot break the site: the browser logs what the policy would
 * have blocked and blocks nothing. Run it for two weeks, read the console on
 * every page type (home, a treatment, the booking form, the map, the consent
 * banner), add any origin that is legitimately needed, then rename the
 * header key to 'Content-Security-Policy'.
 *
 * The hosts below cover what the audit saw: Google Analytics and Google Ads
 * after consent, and the Google Maps embed behind "Show map". 'unsafe-inline'
 * is there because Next.js inlines small scripts; replacing it with nonces is
 * a later step and needs a proxy/middleware.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.google.com https://*.google.co.in https://*.gstatic.com https://*.googleusercontent.com https://googleads.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
  "frame-src https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

export const securityHeaders = [
  // Two years, subdomains included. Add "; preload" only after confirming
  // every subdomain of medicareskin.com serves HTTPS, because preloading is
  // slow to undo.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
];

/**
 * The comparison page lives at the site root, outside /blog/. Move the page
 * file to app/blog/laser-vs-hydrafacial/ (or add it to the blog data), then
 * add this redirect and update its row in lib/content/registry.ts.
 */
export const redirectsToAdd = [
  {
    source: '/laser-vs-hydrafacial',
    destination: '/blog/laser-vs-hydrafacial/',
    permanent: true,
  },
];
