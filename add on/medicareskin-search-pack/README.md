# medicareskin.com search and AI visibility pack

Built from the audit of https://www.medicareskin.com on 29 December 2026.

## Read this first

The live site already scores 100 / 97 / 100 / 100 on Lighthouse mobile
(performance, accessibility, best practices, SEO) and admits every major
search and AI crawler. **Code is not what holds the site back.** Nothing in
this folder will place the clinic first on its own, and no honest pack could.

What the audit found is that visibility is limited by three things:

1. **Clinic facts that disagree across the web** (two addresses, three fees,
   three sets of hours, three experience figures). Fix: `ops/`.
2. **Pages without citable specifics** (no procedure fees, no device names,
   two services with no page). Fix: `nextjs/lib/content/` plus the clinic's
   answers to the questions in `CONFIRM.md`.
3. **About 27 published pages that nothing links to.** Fix:
   `nextjs/components/SiteFooterLinks.tsx` and `RelatedGuides.tsx`.

So the pack has two halves. `nextjs/` is code for the developer. `ops/` is
the work for whoever manages listings and content, and it matters more.

## What is in the folder

```
README.md            this file
CONFIRM.md           every fact the clinic must confirm before going live
CHECKS.md            five-minute checks to run before touching anything
nextjs/              files for the Next.js repository (same paths as the repo)
ops/                 listings, Google profile, content briefs, measurement
railway/             note on Railway: nothing here needs it
```

## For the developer: order of work

The site is Next.js App Router with trailing-slash URLs, deployed (per the
brief) from GitHub to Vercel. Paths under `nextjs/` mirror the repository
root. If the project keeps code under `src/`, put `app/`, `lib/` and
`components/` there. Imports are relative, so no path alias is needed.

**Merge, never overwrite.** The site already has a sitemap, robots rules,
an llms.txt and possibly JSON-LD. Each file's header says what to do when a
counterpart exists.

| Step | Files | What it changes | Risk |
| --- | --- | --- | --- |
| 0 | `CHECKS.md` | Nothing. Shows what already exists | None |
| 1 | `lib/clinic.ts`, `lib/content/registry.ts` | Adds the single source of facts and the URL registry | None: nothing reads them yet |
| 2 | `app/sitemap.ts` | Per-page lastmod; drops changefreq and priority | Low: compare URL count before and after (63) |
| 3 | `lib/seo/schema.ts`, `components/JsonLd.tsx`, `snippets/root-layout.example.tsx` | Clinic, doctor and website JSON-LD on every page; page graphs for treatments, guides, areas, doctor | Low if no JSON-LD exists; merge if it does |
| 4 | `lib/seo/metadata.ts` | Every title ends "Medicare Skin Clinic"; canonical, Open Graph and hreflang from one helper | Low: titles change, so expect a re-crawl |
| 5 | `components/SiteFooterLinks.*`, `components/RelatedGuides.tsx` | Links the guides, About, area pages; add "Guides" to the header menu by hand | None |
| 6 | `lib/content/fees.ts`, `components/FeeTable.tsx`, `components/QuickFacts.tsx` | Fee table and per-page quick facts. Shows "Given after examination" until fees are entered | None |
| 7 | `app/treatments/**`, `app/locations/**`, `app/kn/`, `components/templates/*`, `lib/content/{treatments,areas,kn}*` | Six new pages. **All return 404 until switched on** | None while `live: false` |
| 8 | `scripts/indexnow-*.mjs`, `.github/workflows/seo-checks.yml` | Tells Bing about changed URLs after each deploy; weekly health check | None |
| 9 | `snippets/next.config.additions.ts` | Security headers (CSP in report-only mode) and one redirect | Low: report-only cannot block anything |
| 10 | `snippets/touch-targets.css` | Fixes the one Lighthouse accessibility warning | None |
| opt | `optional/proxy.ts` | Logs AI-crawler visits by page | Adds a function call per request |

### Switching a new page on

Each new page is hidden behind one flag so the code can ship today and the
content can go live when the doctor has approved it.

1. Fill in the page's data file and empty its `confirm` array.
2. In `lib/content/registry.ts`, change that row's `live: false` to
   `live: true` and set `lastModified` to today.
3. Deploy. The page appears, joins the sitemap and footer, and the IndexNow
   job submits it.

### Environment variables

None are needed on Vercel. `INDEXNOW_KEY` is a GitHub Actions secret only.

## How this was tested

In a clean Next.js 16.5.3 / React 19.3.1 / TypeScript 7.1.2 project:

- `tsc --noEmit` passes and `next build` completes.
- With the pack as shipped, the sitemap lists the same 63 URLs the live site
  lists today, and all six new routes answer 404.
- With the new pages switched on, each renders; every JSON-LD block parses
  and every `@id` reference resolves.
- Security headers and the redirect were read back from a local server.
- `scripts/seo-audit.mjs` was run against a mock site seeded with eleven
  faults and reported all of them.
- `scripts/indexnow-submit.mjs` was run against a mock endpoint.
- `optional/proxy.ts` logged GPTBot and PerplexityBot requests.

**Not tested:** against the real repository (not available to the audit) or
on Next.js 14 or 15. The components use only stable App Router APIs. On
Next.js 15 or earlier, `optional/proxy.ts` must be named `middleware.ts`
with the function renamed to `middleware`.

## Rules the code enforces

These follow the National Medical Commission's guideline on advertising of
6 October 2026 (Public Notice R-13014/01/2024-Ethics) and Google's
structured-data policies. They are a reading of the notice, not legal advice.

- No rating, review or testimonial markup anywhere.
- No "best", "No.1", "top", "guaranteed" in titles or descriptions:
  `buildMetadata` warns in development, `seo-audit.mjs` warns in CI.
- No before-and-after imagery in any template.
- Area pages state that there is one clinic and no branch in that area.
- Pages drafted with AI carry a visible disclosure (`ReviewedBy aiAssisted`).
- Unknown facts are left out of the page and the markup, never guessed.
