# medicareskin.com guide and location pack

> **This zip replaces `medicareskin-blog-pack.zip`.** It contains everything in that pack, unchanged, plus the location pages. The guides are covered below. The location pages are covered in `LOCATIONS.md`.

Nineteen patient guides for https://www.medicareskin.com, with the Next.js
code that publishes them. Built on 29 December 2026 from the search and
AI-chat question lists supplied with the brief.

## Read this first

**Guides 1 to 12 are approved and switched on.** Deploying this code
publishes them: each gets a public address, joins the sitemap and is linked
from the footer and from matching treatment pages.

**Guides 13 to 19 are finished drafts and switched off.** They cover Botox,
fillers, skin boosters, glutathione, tattoo removal, carbon laser peel and
IPL, each with 14 to 16 questions and answers. They were written after the
first twelve were approved, so the doctor has not read them. Their addresses
answer 404 and they stay out of the sitemap until she has. See "Publishing
guides 13 to 19" below.

Each of the twelve live pages carries the line "Medically reviewed by Dr. Sujay M, MBBS, DDVL,
Consultant Dermatologist. Karnataka Medical Council Reg. No. 63284. Last
reviewed 29 December 2026. Drafted with AI assistance, then reviewed and
approved by the doctor." `CLINIC-NOTES.md` records the basis for that line.

No pack can make a site first in Google or in AI answers by itself. What
these guides do is give search engines and AI assistants a clear, sourced,
doctor-reviewed answer to each question, on a site that already loads fast
and admits every major crawler. The pages get stronger as the clinic adds
the specifics listed in `OPEN-QUESTIONS.md`: machine names, fees, and the
doctor's own notes.

## What is in the folder

```
README.md            this file, for the developer
CLINIC-NOTES.md      approval record, the seven drafts, what was left out of the brief and why
OPEN-QUESTIONS.md    clinic facts still to add to guides 1 to 12 (none blocks a page)
LOCATIONS.md         the location pages: what was built and why not a page per locality
locality-coverage.csv  all 315 supplied localities, each with the page that serves it
keyword-map.csv      the 30 listed queries one by one, and the Bengaluru local variants by pattern:
                     new guide, existing page, or not written and why
reading-copies/      all nineteen guides as plain text. 00-all-guides.md holds every guide;
                     00-drafts-awaiting-review.md holds the seven for the doctor to read
nextjs/              files for the Next.js repository (same paths as the repo)
```

`nextjs/` contains everything from the first pack (`medicareskin-search-pack`)
plus the guide module, so it can be used on its own. The first pack's
`CONFIRM.md`, `CHECKS.md`, `ops/` and `railway/` notes still apply and are
not repeated here. The six new pages from the first pack (two treatment
pages, three area pages, the Kannada page) are still switched off: they have
their own open questions and were not part of this approval.

## If the first pack is already in the repository

Copy these, and only these.

New files:

```
lib/content/guides/                         19 guide data files, types.ts, index.ts
components/templates/GuidePageTemplate.tsx
components/GuideList.tsx
app/blog/<slug>/page.tsx                    19 routes
scripts/approve-guides.mjs
```

Changed files (replace, or merge if you edited them):

| File | What changed |
| --- | --- |
| `lib/content/registry.ts` | Imports the guides and appends one row per guide. The 69 existing rows are untouched |
| `lib/seo/schema.ts` | `guideGraph` gains `author`, `citations`, `crumbName`. The page node no longer says a guide is "about" the clinic |
| `components/ReviewedBy.tsx` | New `byline` prop ("reviewed" or "written"); `longDate` is exported; the AI line now reads "reviewed and approved" |
| `components/templates/templates.module.css` | Guide styles appended at the end |

## If starting from this pack alone

Paths under `nextjs/` mirror the repository root. If the project keeps code
under `src/`, put `app/`, `lib/` and `components/` there. Imports are
relative, so no path alias is needed. Merge, never overwrite: follow the
order of work in the first pack's README (each file's header says what to do
when a counterpart exists), then add the guide files above.

## Deploying

1. Copy the files, commit, push to GitHub.
2. Vercel builds and deploys as usual. No environment variables are needed.
3. Check after the deploy:
   - `/blog/which-laser-is-safe-for-indian-skin/` loads, and so do the other
     eleven approved addresses in `reading-copies/00-all-guides.md`.
   - `/blog/botox-for-wrinkles-what-to-expect/` answers 404. That is correct
     until guides 13 to 19 are approved.
   - `/sitemap.xml` lists 75 URLs (63 before, plus 12), and the twelve new
     rows are dated 2026-12-29.
4. Add `<GuideList />` to `app/blog/page.tsx` (see the file's header) so the
   blog index lists the new guides.
5. Tell the search engines:
   `INDEXNOW_KEY=<key> node scripts/indexnow-submit.mjs --since=2026-12-29`
   for Bing, and request indexing of the twelve addresses in Google Search
   Console.

Railway: nothing here needs it. If the site itself is deployed on Railway
instead of Vercel, the same files work unchanged and deploy from the same
GitHub repository; change any build setting in the Railway dashboard. No
`railway.json` is included because Railway marks config-as-code files as
deprecated for new services.

## Publishing guides 13 to 19

Give Dr. Sujay M `reading-copies/00-drafts-awaiting-review.md`. When she has
read a guide, copy her corrections into its data file and record the
approval:

```
node scripts/approve-guides.mjs --date=<the day she read it> botox-for-wrinkles-what-to-expect
node scripts/approve-guides.mjs --date=<the day she read them> --drafts   all seven at once
```

The command sets `live`, the two dates and empties `confirm`, printing the
clinic questions it drops so you can keep them. Commit and deploy: the
guide appears, joins the sitemap and gets her review line with that date.
`--drafts` touches only guides that are switched off, so the review dates
of the twelve live guides do not move.

Run it only for guides she has read. The page then states, under her name
and council number, that she reviewed it on that date.

## Changing a guide later

Each guide is one data file, for example
`lib/content/guides/laser-toning-for-melasma.ts`. The page, its metadata,
its structured data and the sitemap row are all built from it.

- **Edit the text**, have the doctor check the new wording, then move the
  review date:
  `node scripts/approve-guides.mjs --date=<the day she checked it> laser-toning-for-melasma`
- **Add her note**: put two or three sentences in `doctorNote`. It appears
  near the top of the page under her name.
- **Add fees**: enter them in `lib/content/fees.ts`. Every guide that shows
  a fee line picks them up.
- **She rewrote a guide herself**: add `--byline=written`. The page then
  says "Written by" and the markup names her as author. Set `aiAssisted` to
  `false` only if no AI-drafted wording remains.
- **Take a guide down**: `node scripts/approve-guides.mjs --off <guide>`.
  Its address answers 404 and it leaves the sitemap, footer and links on the
  next deploy.

Do not change `lastReviewed` for any other reason. A guide is shown only
while `live` is true, both dates are set and `confirm` is empty; otherwise
the build log says why it is held back.

## What each page gives a search engine or AI assistant

| Element | Why it is there |
| --- | --- |
| "In short" answer, 40 to 60 words, directly under the H1 | The passage most likely to be quoted. It stands on its own |
| One comparison table where the question is a comparison | Tables are lifted whole into answers and are quick to read on a phone |
| Five or six questions, each answered in its first sentence | Matches how people phrase follow-up questions |
| References to AAD, DermNet, IADVL and PubMed papers | Lets a reader, or a model, check each claim |
| Reviewer's name, qualifications, council number and date | Who is accountable for the medical content |
| "At Medicare Skin Clinic": doctor, fee, address, hours, phone | Ties the guide to one clinic in Bengaluru, from `lib/clinic.ts` |
| JSON-LD: MedicalWebPage, BlogPosting, BreadcrumbList, FAQPage | Same facts in machine-readable form, linked to the clinic and doctor nodes |
| Canonical URL, article Open Graph tags, per-page sitemap date | Standard hygiene |

Author markup follows the byline. These guides were reviewed, not written,
by the doctor, so the markup names the clinic as author and the doctor as
reviewer. The markup never claims more than the page does.

Google's own guidance (updated 2 December 2026) is that AI features need
nothing beyond a page being crawlable, indexed and eligible for snippets.
There is no special markup for AI answers, so none is invented here.

## How this was tested

In a clean Next.js 16.5.3 / React 19.3.1 / TypeScript 7.1.2 project, on the
exact files in this folder:

- `tsc --noEmit` passes and `next build` completes.
- The 12 approved guide routes answer 200 and the 7 draft routes answer 404.
  The sitemap lists 75 URLs, 12 of them dated 2026-12-29, none of them a
  draft. The registry holds 88 rows with no duplicates.
- The six first-pack pages that are still switched off answer 404.
- On every approved guide: one H1; the review line reads as quoted above; the
  visible question-and-answer text matches the FAQ markup exactly; every
  JSON-LD block parses and every `@id` reference resolves; author is the
  clinic, reviewer is the doctor, and all dates are 2026-12-29.
- 15 existing treatment pages now link to at least one new guide.
- Data checks on all 19: title 55 to 65 characters with the brand suffix,
  description 139 to 157, "In short" answer 51 to 60 words, no answer in a
  question list longer than 60 words, table rows match their columns, every
  linked page exists in the registry.
- The 7 drafts were switched on in a test copy only: each returned 200 with
  14 to 16 questions, the sitemap rose to 82, the question-and-answer text
  matched the FAQ markup and every JSON-LD block parsed. The test copy was
  then restored; the files shipped here have them switched off.
- `scripts/approve-guides.mjs`: refused a missing guide name, a malformed
  date, a future date and an unknown guide; `--dry-run` wrote nothing;
  `--drafts` selected exactly the seven switched-off guides; the real run on
  the first twelve produced the files shipped here.

Before the first twelve were switched on, the gate itself was tested: with the
guides off every route answered 404 and the sitemap stayed at 63; a guide
set to `live: true` without review dates stayed hidden and the build log
said why. One guide was opened at phone width (390 px) in headless Chrome
and read top to bottom: the layout holds and the four-column table scrolls
sideways inside its own box. The "swipe sideways" hint was added after that
screenshot and confirmed in the page HTML, not re-photographed.

**Not tested:** against the real repository (not available), with the
site's own fonts and colours, or on Next.js 14 or 15. The components use
only stable App Router APIs and inherit the site's styles.

## Rules the guides follow

- No "best", "No.1", "top", "guaranteed" or "permanent" as a promise. Where
  those words appear, the sentence is telling the reader to distrust them.
- No patient reviews, ratings, testimonials or before-and-after photos.
- No other clinic is named or compared.
- No fee that the clinic has not given. Until fees are entered the page says
  "fee given after examination", as the site does today.
- Clinic-specific figures (sessions, gaps, downtime) are the ones on the
  clinic's own homepage. Everything else is general and is referenced.
- Prescription medicines are named as classes of treatment a dermatologist
  may use, never as instructions.

These follow the NMC guideline of 6 October 2026 as read by a non-lawyer.
They are not legal advice.
