# Medicare Skin & Cosmetic Clinic: website UX + visibility fix kit
Prepared 9 December 2026

## Read first
- **01-Audit-Report.html** — the list of problems, in priority order, with screenshots. Opens in any browser, including on a phone.
- **02-Fix-Tracker.csv** — the same 37 items as a checklist for the developer (open in Excel or Google Sheets; tick the status column).

## Folders

| Folder | For | What's inside |
|---|---|---|
| `A-Quick-fixes-current-site` | Developer, this week | Drop-in `patch.css` + `patch.js` for medicareskin.in (tested on the live page), corrected `<head>` and schema, exact edits for index.html and main.js |
| `B-Domain-crawl-redirects` | Developer, this week | robots.txt (lets Google and AI assistants in), llms.txt, sitemap.xml, redirects from .in to .com, server caching and security headers |
| `C-New-pages-and-components` | Developer, weeks 2-4 | Working homepage and treatment-page templates, one CSS file, one JS file, one config file for clinic facts, schema, fonts, link-preview image, 20-page plan |
| `D-Content-and-compliance` | Clinic + Dr. Sujay | Every claim to rewrite (NMC guidelines, 6 Oct 2026), treatment page briefs, FAQ bank, privacy notice and consent text |
| `E-Local-SEO` | Clinic staff | One master name/address/hours, directory fix list, Google Business Profile playbook with review-reply templates |
| `F-Tracking-and-checks` | Developer | GA4 + Google Ads event script, targets, pre-launch checklist |
| `preview` | Everyone | Before/after screenshots of the current site and screenshots of the new design |

## Order of work
1. **Week 1:** robots.txt (B) · rewrite claims (D1) · decide hours and address (E1) · upload patch.css and patch.js (A3, A4) · new `<head>` and schema (A5, A6) · consent line + privacy policy (A1 §6, D4) · reply to the open 1-star Google review.
2. **Week 2:** Dr. Sujay approves the sample acne-scar page, then the first pages are written (skin allergy, pigmentation, acne, hair fall, laser hair reduction, fees). Take a plain portrait and entrance photos.
3. **Week 3:** build the pages on medicareskin.com from the templates (C); test bookings; fix directory listings (E).
4. **Week 4:** change Google Ads URLs, switch on the .in → .com redirects, Search Console change of address, submit the sitemap, start weekly Google posts.

## Decisions only the clinic can make
- [ ] Real opening hours (Google says 10 am-6 pm Mon-Sat; the website said 7:30 pm) and whether Sunday appointments exist
- [ ] Whether the JP Nagar addresses on Lybrate, Sulekha and Drlogy are old (close them) or a second consulting location (list separately)
- [ ] Keep medicareskin.com as the main address (recommended: Google Maps and directories already point to it)
- [ ] Keep or drop Lucky Orange session recording on form pages
- [ ] Keep the "I'm not a robot" box, or switch to the honeypot + server checks

## Fill-in values
Search every file for `REPLACE_`. You'll need: Karnataka Medical Council registration number, door/building number, consultation fee, procedure fees, languages spoken, payment methods, parking, the date of the last medical review, and confirmation that `info@medicareskin.com` is a working mailbox.

## Important notes
- Medical text in the templates and FAQ bank is **sample content** based on typical dermatology practice. Dr. Sujay must read and approve every sentence before publishing.
- Compliance notes summarise published reports of the NMC advertising guidelines (6 Oct 2026) and the DPDP Rules, 2025. They are not legal advice.
- medicareskin.com refused automated reading, so its findings come from search engines' indexed copies. medicareskin.in was tested in a real browser at phone and desktop size.
- Font files are under the SIL Open Font Licence (`C-New-pages-and-components/fonts/OFL-LICENSE.txt`). All other code in this kit can be used and changed freely by the clinic and its developers.
