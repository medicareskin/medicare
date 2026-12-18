# Medicare Skin & Cosmetic Clinic: website kit, v2 (brand edition)
Prepared 9 December 2026. Brand edition 17 December 2026.

## What's new in v2
- **The clinic's brand standard is applied** to every new page: ivory grounds, midnight-indigo type, orchid-plum buttons, champagne hairlines, Cormorant Garamond + Jost, square cards, arch-topped frames, sticky ivory header (logo left, menu centre, Book right) and a WhatsApp button bottom right. Token names in the CSS are the brand standard's own (`--midnight-indigo`, `--orchid-plum` ...).
- **Three more ready pages:** doctor profile (`/dr-sujay-m/`), fees (`/fees/`) and contact (`/contact/`), next to the homepage and the treatment template. Five templates in all.
- **Logo and icons** made from the clinic's own JPEG master (white box removed, nothing redrawn): colour logo, reversed ivory logo, lotus mark, favicon and app icons. Interim until the designer sends the vector set.
- **New folder G:** brand tokens (CSS + JSON), how each brand rule maps to code, photography brief, and an optional brand layer for today's WordPress site.
- **New link-preview image** in the brand look (what WhatsApp shows when someone shares the site).
- **Re-checked 17 Dec 2026:** nothing has changed on the live sites yet. medicareskin.in still says "India's No 1", "99% Success Rate" and "15,000+ Happy Patients" and shows 10 am to 7:30 pm (Google says 6 pm); medicareskin.com still turns away automated readers. Week 1 below is still the place to start.
- Two parts of the brand standard were changed to meet the NMC guidelines (6 Oct 2026): before/after photos became "Your treatment plan", and testimonials became a link to the clinic's Google reviews. The hero shows the clinic, not the doctor. Details in `C-New-pages-and-components/README.md`.

## Read first
- **01-Audit-Report.html**: the problems in priority order, with screenshots of the current site and the new design. Opens in any browser, including on a phone.
- **02-Fix-Tracker.csv**: the developer's checklist: the 37 audit items plus 6 brand tasks (G1 to G6). Open in Excel or Google Sheets.

## Folders

| Folder | For | What's inside |
|---|---|---|
| `A-Quick-fixes-current-site` | Developer, this week | Drop-in `patch.css` + `patch.js` for medicareskin.in (tested on the live page), corrected `<head>` and schema, exact edits for index.html and main.js |
| `B-Domain-crawl-redirects` | Developer, this week | robots.txt (lets Google and AI assistants in), llms.txt, sitemap.xml, redirects from .in to .com, server caching and security headers, Bing and IndexNow |
| `C-New-pages-and-components` | Developer, weeks 2-4 | Five brand-edition templates (home, treatment, doctor, fees, contact), one CSS, one JS, one config file for clinic facts, schema, fonts, logo, icons, link-preview image, 20-page plan |
| `D-Content-and-compliance` | Clinic + Dr. Sujay | Every claim to rewrite (NMC guidelines), brand voice, treatment page briefs, FAQ bank, privacy notice and consent text |
| `E-Local-SEO` | Clinic staff | One master name/address/hours, directory fix list, Google Business Profile playbook with review replies and the brand look |
| `F-Tracking-and-checks` | Developer | GA4 + Google Ads event script (now also tracks the WhatsApp button and menu), targets, pre-launch checklist |
| `G-Brand-standard` | Developer + designer | Brand tokens, logo and icon files, photography brief, voice, interim WordPress brand layer |
| `preview` | Everyone | Screenshots of the current site (before/after patches) and of the brand-edition pages |

## Order of work
1. **Week 1:** robots.txt (B) - rewrite claims (D) - decide hours and address (E1) - upload patch.css and patch.js (A3, A4) - new `<head>` and schema (A5, A6) - consent line + privacy policy (A1 section 6, D4) - reply to the open 1-star Google review. Optional: the WordPress brand layer (G) so today's .com already looks on brand.
2. **Week 2:** Dr. Sujay approves the acne-scar sample page and the doctor, fees and contact pages. Write skin allergy, pigmentation, acne, hair fall and laser hair reduction from the treatment template. Photo shoot to the brand brief. Ask the designer for the vector logo set.
3. **Week 3:** build the pages on medicareskin.com from folder C; test bookings; fix directory listings (E); brand the Google profile, Instagram and WhatsApp Business.
4. **Week 4:** change Google Ads URLs, switch on the .in to .com redirects, Search Console change of address, submit the sitemap, Bing + IndexNow, start weekly Google posts.

## Decisions only the clinic can make
- [ ] Real opening hours (Google: 10 am-6 pm Mon-Sat; medicareskin.in: 10 am-7:30 pm and "Sunday by prior appointment") and whether Sunday appointments exist
- [ ] Whether the JP Nagar addresses on Lybrate, Sulekha and Drlogy are old (close them) or a second consulting location (list separately)
- [ ] Keep medicareskin.com as the main address (recommended: Google Maps and directories already point to it)
- [ ] Whether Dr. Sujay's profile page shows a plain portrait (NMC: no doctor's photo used for self-advertisement)
- [ ] Keep or drop Lucky Orange session recording on form pages
- [ ] Keep the "I'm not a robot" box, or switch to the honeypot + server checks

## Fill-in values
Search every file for `REPLACE_` (shown with a yellow highlight in the pages). You'll need: Karnataka Medical Council registration number, door/building number, consultation fee and follow-up fee, fee per session for each procedure, whether fees include GST, MBBS college and year, memberships, languages spoken, online consultation yes/no, payment methods, parking, the date of the last medical review, and confirmation that `info@medicareskin.com` is a working mailbox.

## Important notes
- Medical text in the templates and FAQ bank is **sample content** based on typical dermatology practice. Dr. Sujay must read and approve every sentence before publishing.
- Compliance notes summarise published reports of the NMC advertising guidelines (6 Oct 2026) and the DPDP Rules, 2025. They are not legal advice.
- medicareskin.com refused automated reading, so its findings come from search engines' indexed copies, and the WordPress brand layer is untested on it: try it on a staging copy first.
- Fonts (Cormorant Garamond, Jost) are under the SIL Open Font Licence (`C-New-pages-and-components/fonts/OFL-*.txt`). The logo files belong to the clinic. All other code in this kit can be used and changed freely by the clinic and its developers.
