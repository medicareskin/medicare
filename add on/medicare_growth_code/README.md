# Medicare Skin and Cosmetic Clinic — final approved integration release 1.3

Clinical review: Dr. Sujay M, 8 December 2026, 15:55 IST (user-confirmed). Staging and final deployment authorization are user-confirmed. No live website changes or paid measurement performed by this package.

## Developer: start here
1. Use `copy-ready/` for complete rendered page HTML, page-specific JSON-LD, CSS, robots, sitemap and llms.txt. These are integration references, not a replacement for the live site. Merge each page/head/schema into the actual existing CMS; do not publish duplicate canonical tags or duplicate schemas. Preserve live routes, booking forms, privacy policy, images, and unrelated sitemap entries. Follow `integrations/route-migration.json` only after verifying live URL mappings. Do not deploy the preview folder.
2. Update `config/clinic.json` with any verified additional details. Name, telephone and review timestamp are supplied by the clinic representative. Address/email come from published clinic pages, and KMC registration 63284 from Practo; cross-check records before production. Hours and email differ between some public sources; the contact-page email is used and hours omitted pending reconciliation. The clinic representative supplied the exact Google Maps and WhatsApp links in this revision. QR codes encode these URLs verbatim. Exact coordinates, Place ID, social handles, approved booking/privacy URLs and image files remain unverified. Blank optional values are intentionally omitted, not invented. Existing working integrations should be retained. Verify that both links open the intended destination on a real mobile device after integration.
3. For images, reuse the authorized original clinic/doctor photographs from www.medicareskin.com or www.medicareskin.in. Copy originals from CMS storage to assets, optimize WebP/AVIF, set heroImagePath and socialImagePath to the actual local files and heroWidth/heroHeight to actual intrinsic dimensions. Keep original consent/usage rights; do not reuse identifiable patient pictures without appropriate permission. No photo bytes were accessible to package in this revision. Existing live images should remain intact. Without image files the copy-ready output is text-first and uses a summary social card.
4. `python3 build.py --integration --output copy-ready-new` regenerates the integration pages with no fake values; `python3 tests/validate.py copy-ready-new --production` checks HTML, links, schema, and crawler files. Confirm the sourced facts and set confirmedByClinic=true, then `python3 prepare_release.py` builds and validates a new dist directory for standalone production. Do not replace the live website wholesale. No extra management approval is required for previously approved scope; technical checks and accurate factual data are still required.
5. Clinical review applies to the five supplied treatment pages. Review date in JSON-LD and sitemap is 2026-12-08; visible review time is 3:55 PM IST. Other planned treatment/locality pages in the 40-keyword architecture must have their own unique clinical content before indexing. Do not claim clinics exist in every Bengaluru locality.
6. Merge crawler rules, sitemap, llms.txt and canonical URLs into live settings; verify preferred www host before switching any existing canonical. Keep private areas authenticated. Verify Google Search Console, Bing Webmaster Tools, Google Business Profile, PageSpeed Insights, schema validators, actual HTTP status, phone click, booking and privacy. Zero paid monitoring unless separately approved.

## File placement
- copy-ready/<route>/index.html: complete copy-ready HTML; schema.json beside each page is matching structured data. Do not inject the reference site graph into every page.
- copy-ready/assets/medicare.css: public assets; merge without overriding unrelated styles.
- copy-ready/robots.txt, sitemap.xml, llms.txt: merge at public root.
- config/site-architecture.json, ai-prompts.json: 40-keyword plan, 15 AI prompts. No paid runs.
- templates/ and integrations/: editable source and framework adapters; review with actual stack.
- README_v1_1_REFERENCE.md: detailed historical implementation guidance; newer config and instructions supersede old placeholders.

## Source records
- https://medicareskin.com/contact-us/ and https://medicareskin.com/about-us/ (address, telephone, contact email, credentials)
- https://medicareskin.in/ (corroborating address and phone; image source authorized by user)
- https://www.practo.com/Bangalore/clinic/medicare-skin-cosmetic-clinic-jp-nagar-1-phase-1 (clinic profile; hours conflict with about page)
- https://www.practo.com/bangalore/doctor/dr-sujay-m-dermatologist-cosmetologist?practice_id=776524&specialization=Dermatologist (KMC registration publicly listed; verify against certificate)

No ranking or AI citation is guaranteed. Avoid unsupported #1 claims, guaranteed cures or device claims. Clinical/staging approval is recorded as supplied by user, not independently witnessed.

## Contact links and QR codes (v1.3)
- Google Maps: https://maps.app.goo.gl/TTGt4iiiH5ijTBiE7?g_st=ac
- WhatsApp: https://wa.me/919242855707
- Copy `copy-ready/assets/qr/` to `/assets/qr/` in the live public root, preserving names. PNG and SVG files are supplied for each link; PNGs are embedded on homepage, booking and clinic-location pages. All 15 reference pages contain clickable WhatsApp and Directions links.
- `integrations/contact-links.html` is the standalone copy-paste block for existing CMS pages. `assets/medicare.css` contains the associated responsive styles.
- QR PNG payloads were decoded locally and matched exactly. QR destination ownership and remote availability were not independently tested. If a URL changes, regenerate both QR formats and rerun the validation before deploying.
