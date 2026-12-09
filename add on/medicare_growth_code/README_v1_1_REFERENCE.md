Historical guidance only; superseded by README.md and config/clinic.json for release 1.2.

# Medicare Skin — SEO, AEO, GEO & AI discovery | final approved release 1.1

**Approval recorded 8 December 2026:** Clinical review by Dr. Sujay M, staging validation and final deployment authorization are complete, as confirmed by the user. See `FINAL_APPROVAL.md` and `RELEASE_APPROVAL.json`. This package does not independently verify those approvals. The remaining steps are factual configuration and technical release checks, not a new approval request.

## 1. Start here (developer)

This is a dependency-free Python 3.10+ static HTML reference build and integration pack, not a verified patch for the unknown production framework. The live homepage was accessible on 8 December 2026 and has already been redesigned. Do not replace the live homepage, booking integration, CMS, existing metadata, sitemap, privacy policies or server configuration wholesale. Work on a separate branch/staging environment behind authentication. Deployment of the approved scope is authorized by the user. No paid tracking is authorized. No live deployment has been performed by this package.

1. Unzip. Run `python3 -m http.server 8080 --directory preview` and open `http://localhost:8080/treatments/skin/acne-scar-treatment/`. The included preview has noindex, blocked robots, no live contact controls and no embedded placeholder schema. Do not deploy preview publicly; use authentication and X-Robots-Tag on staging.
2. In `config/clinic.json`, replace every `[INSERT_EXACT_...]` value using the legend below. Remove unverifiable `sameAs` entries rather than create fake ones. Add verified original image files in `assets/`. Optional WOFF2 font must be licensed. Verify hero dimensions against the real image and set the matching CSS aspect ratio if not 3:2. Use actual consultation hours rather than facility hours.
3. Clinical approval has been reported complete. Copy the actual signed-off per-treatment review dates into `reviewDates`, keyed by exact route with actual ISO dates, e.g. `YYYY-MM-DD`. All 15 included reference routes are already recorded in `approvedRoutes`; preserve the approved content. Planned routes in `config/site-architecture.json` require unique completed content and implementation before release; they are deliberately not emitted as thin pages. `siteDeploymentApproved` is already true. Set `confirmedByClinic` true only after the exact production values and dates have been checked.
4. Verify canonical origin, slash conventions, existing URL inventory, appointment and policy routes before changing anything. Adapt config and route code to the existing CMS if needed; preserve indexed live routes and record individually verified 301 mappings in `integrations/route-migration.json`. The current public homepage links to several routes that were not retrievable in this audit; this is not proof of a 404.
5. Run `python3 prepare_release.py` (or `python3 build.py --production --output ./dist`). The build fails if required facts, assets, review dates or route approval are absent. Use a new output directory on subsequent builds. Run `python3 tests/validate.py dist --production`. Copy only approved generated files into their existing equivalents; merge sitemap entries with all other verified live canonical URLs. `dist/<route>/index.html` contains complete HTML; `dist/<route>/schema.json` is the matching graph. For a CMS, copy the generated page head, article, CTA and graph into the server-rendered page template instead of replacing the app. Use the optional Next.js adapter only if that is the actual stack. The adapter expects approved server-side content and is not a standalone Next.js application.
6. Copy generated `dist/robots.txt`, `dist/sitemap.xml`, `dist/llms.txt` to public root after merging and checking current rules. Root-level source `robots.txt` and `llms.txt` are proposed templates, not deployable unchanged. Training crawler access follows the requested policy; clinic owner may set `allowTrainingCrawlers` false without blocking search-specific crawlers. Google-Extended also controls grounding outside Google Search. Robots rules do not protect private data: authenticated access controls, server-side authorization, noindex for public-but-nonindexable pages, and secure log configuration are required. Keep private booking/medical data out of sitemaps, llms.txt, schema and tracking. No AI crawler access to private pages.
7. Staging validation and approval are reported complete. Take backups and carry out final technical deployment checks in the actual production framework. Run Google Rich Results Test and Schema.org Validator, mobile PageSpeed Insights, Search Console URL Inspection, Bing Webmaster Tools sitemap validation; confirm real links, redirects, accessibility, form delivery, consent, appointment confirmation, response status, cache and canonical consistency. Submit the merged sitemap to Google/Bing. Optionally use `integrations/indexnow.py` (dry run unless `--submit`, which requires a verified hosted key and should only submit URLs in the approved scope). Do not send patient data or treatment-specific conversions to ad platforms.

## 2. File placement

| File | Placement/use |
|---|---|
| `schema.json` | Complete site graph reference with five procedure nodes and individual FAQ/MedicalWebPage nodes. **Not a sitewide injection**. Use page-specific generated schema embedded in approved HTML. |
| `templates/acne-scar-schema.json` | Full acne scar graph reference, with unresolved clinic fields. |
| `templates/head-tags.html` | Server-side template; `build.py` resolves metadata, canonical, OG, Twitter, geo, image and optional font preload; copy rendered head from approved page. |
| `templates/page.html` | Semantic HTML5, header/main/article/section/aside/footer and sticky CTA. |
| `assets/medicare.css` | Public `/assets/medicare.css`; framework-independent CSS, no runtime Tailwind CDN. |
| `config/content.json` | Five treatment pages; clinical approval reported complete, actual review dates required. |
| `config/site-architecture.json` | 40 keyword mappings, exact proposed URLs, hubs and internal link rules; not automatically published. |
| `config/ai-prompts.json` | 15 neutral AI prompts and measurement fields. No paid checks run. |
| `robots.txt` / `llms.txt` | Root templates; generate verified versions and merge with live configuration. |
| `preview/` | 15 complete reference pages with noindex, no live contact or schema; only for local/staging preview. |
| `integrations/` | Framework, server, tracking, IndexNow and migration references. |
| `tests/validate.py` | Local HTML/JSON-LD, internal links, canonical and release safety checks. |

## 3. Exact-value legend

All values must be confirmed against clinic records, not guessed.

| Config field / placeholder | Source |
|---|---|
| `[INSERT_EXACT_MEDICAL_COUNCIL_REGISTRATION]` | Actual Karnataka/state medical council registration; verify credentials against official records. |
| `[INSERT_EXACT_STREET_ADDRESS]` | Official clinic address matching verified Google Business Profile. |
| `[INSERT_EXACT_E164_PHONE]` | Clinic phone in E.164, e.g. +91 followed by verified 10 digits. |
| `[INSERT_EXACT_WHATSAPP_DIGITS]` | Clinic-owned WhatsApp number, 91 followed by verified 10 digits, no plus. |
| `[INSERT_EXACT_CLINIC_EMAIL]` | Clinic-controlled official mailbox. |
| `[INSERT_EXACT_LATITUDE]`, `[INSERT_EXACT_LONGITUDE]` | Exact verified Google Maps pin coordinates. |
| `[INSERT_EXACT_GOOGLE_PLACE_ID]` | Actual Google Maps Place ID, not an inferred CID. |
| `[INSERT_EXACT_GOOGLE_BUSINESS_PROFILE_URL]` | Verified Google Business Profile public URL. |
| `[INSERT_EXACT_OFFICIAL_CLINIC_DIRECTORY_URL]` | Verified clinic directory/social entity URL; optional if unavailable. |
| `[INSERT_EXACT_DOCTOR_PROFESSIONAL_PROFILE_URL]` | Verified doctor registration/professional directory entity URL; optional if unavailable. |
| `[INSERT_EXACT_CONSULTATION_HOURS]` | Actual clinician availability approved by clinic, including holiday exceptions handled in live GBP. |
| `[INSERT_EXACT_EXISTING_HTTPS_BOOKING_URL]` | Existing working HTTPS appointment flow (not a loop to generated page). |
| `[INSERT_EXACT_EXISTING_HTTPS_PRIVACY_URL]` | Existing approved privacy policy. |
| `[INSERT_EXACT_LOCAL_SOCIAL_IMAGE_PATH]` | Original authorized social sharing image in assets, ideally 1200×630. |
| `[INSERT_EXACT_LOCAL_CLINIC_HERO_IMAGE_PATH]` | Original authorized clinic photo in assets, optimized WebP/AVIF, matching intrinsic dimensions. |
| `[INSERT_EXACT_MEDICAL_REVIEW_DATE]` | Actual signed-off date for each clinical page; do not backdate. |

## 4. Live homepage corrections before deployment

The retrieved homepage lists +91 92428 55707, a Jyothi Layout address, a clinic Gmail address and a consultation schedule. These are publicly claimed, not independently verified. Multiple facility/consultation hour statements conflict; reconcile all hours and GBP. Remove or substantiate claims including “70–85% scar reduction”, “painless”, “permanent”, “safe for all Indian skin types”, “zero downtime”, “zero cross-contamination risk”, “resolve permanently”, case counts, review counts and blanket US FDA device claims. Verify specific device model, intended use and regulatory clearance before any factual device statement. Do not publish promotional rankings or testimonials contrary to applicable professional ethics. Do not create a clinic location in Koramangala, Indiranagar, Whitefield or Malleshwaram if none exists. Do not use the 2005 credential date until checked. Clinical approval is reported complete; preserve the signed-off material and check current applicable NMC/KMC obligations.

## 5. Search & measurement configuration

Google Search Console: https://search.google.com/search-console/ ; Bing: https://www.bing.com/webmasters/ ; Google Business Profile: https://business.google.com/ ; Bing Places: https://www.bingplaces.com/ . Use dedicated verified clinic properties. Submit only verified public canonical URLs. Yahoo and DuckDuckGo depend in part on external index sources; there is no universal submission or ranking guarantee for AI systems. Use the supplied prompts and saved OpenSEO project https://app.openseo.so/p/2e929295-21dd-4d70-8223-b501a9fbaade . Do not start paid or recurring checks without separate approval. For analytics, use aggregate privacy-reviewed counts; optional first-party event integration is supplied with no endpoint implementation, as existing server is unknown. Never collect or transmit symptoms, diagnoses, medical form data, patient identifiers, or condition-specific page context to marketing analytics. Do not enable automatic page views on sensitive pages without privacy review.

## 6. Primary references (checked December 2026)

- Current public homepage: https://www.medicareskin.com/
- Google AI search guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Google-Extended: https://developers.google.com/crawling/docs/google-extended
- FAQ rich result eligibility is restricted: https://developers.google.com/search/blog/2023/08/howto-faq-changes
- NMC ethics rules: https://nmc.org.in/page/rules-regulations-rules-regulations-of-erstwhile-mci-code-of-medical-ethics-regulations-2002 ; confirm later amendments with counsel/clinic: https://nmc.org.in/page/rules-regulations-rules-and-regulations-nmc
- Clinical references are included in each treatment page. No promise of ranking, featured snippet, AI citation, clinical outcome, zero CLS or medical/legal compliance is made. Technical tests check generated output, not the live website. The llms.txt convention is optional and not a guaranteed search indexing mechanism.
