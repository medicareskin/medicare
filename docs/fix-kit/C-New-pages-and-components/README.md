# C. New pages and components for medicareskin.com

Open `page-home.html` and `page-treatment-template.html` in a browser (straight from this folder) to see them working. Screenshots: `preview/new-design/`. Opened from disk, the browser console shows two font-preload warnings; they go away on a web server.

## What's here

| File | Purpose |
|---|---|
| `page-home.html` | Complete homepage. Each block marked `COMPONENT:` can be copied on its own. |
| `page-treatment-template.html` | Complete treatment page (sample: acne scars). Copy it for every treatment in `page-plan.csv`. **The medical text is a sample: Dr. Sujay must approve it.** |
| `medicare.css` | All styles, mobile first, one file (about 24 KB before minifying, no framework). |
| `medicare.js` | All behaviour, no libraries: open/closed line, hours table, booking form, menu, action bar, map on tap. |
| `clinic-config.js` | **One place** for phone, WhatsApp, address, map pin, opening hours, closed dates, booking time windows and form endpoint. |
| `schema-site-graph.json` | Structured data for every page: clinic + doctor + website. |
| `schema-treatment-page.json` | Structured data for a treatment page: MedicalWebPage + MedicalProcedure + FAQPage + BreadcrumbList. |
| `page-plan.csv` | 20 pages to build: URL, H1, title (≤60 chars), meta description (≤155), searches to target, notes. |
| `fonts/` | Atkinson Hyperlegible Next, 400 + 700, Latin + Latin-extended (₹). ~40 KB in total. SIL Open Font Licence. |
| `img/share-1200x630.jpg` | Link-preview image for WhatsApp/Facebook (upload to `/img/`). |

## Going live
1. Put the files at the web root: `/medicare.css`, `/medicare.js`, `/clinic-config.js`, `/fonts/…`, `/img/…`.
2. In the HTML change the relative paths (`medicare.css`, `fonts/…`) to root paths (`/medicare.css`, `/fonts/…`).
3. Set `bookingEndpoint` in `clinic-config.js` to the form handler on medicareskin.com (field names already match the current `formController2.php`: `firstname`, `phone`, `concern`, `appointment_date`, `appointment_time`, honeypot `b_website`, plus new `consent`). With no endpoint, the form hands the details to WhatsApp instead.
4. Replace every `REPLACE_` value (shown with a yellow highlight on screen). The browser console warns if any are left.
5. Swap the text logo in the header for the lotus logo (SVG), and the photo placeholder for a plain portrait of Dr. Sujay (720 × 900, no text printed on it).
6. Keep the same `<script type="application/ld+json">` site graph on every page; add the page graph on treatment pages. Test with Google's Rich Results Test and validator.schema.org.

## Design choices (so changes stay consistent)
- **Task first.** The first screen answers "is this the right place for my problem?" with a list of 12 concerns in patients' words, each linking to its own page. On phones it starts within the first screen; on desktop it sits beside the headline.
- **Facts, not claims.** Qualifications, registration number, years in practice, fees, sessions, downtime and risks. No "best", "No. 1", patient counts, success rates or testimonials (NMC guidelines, 6 Oct 2026).
- **Colour from the lotus logo:** aubergine `#22123a` (text), plum `#7a1a61` (main buttons and links), petal `#f8f1f6` (soft sections), leaf `#0e6b45` (WhatsApp and "open now"). All text pairs pass WCAG AA; most pass AAA.
- **Type:** Atkinson Hyperlegible Next, a typeface designed for readers with low vision. Body 17 px, nothing below 15 px, headings 26-58 px.
- **One persistent action:** on phones a single bottom bar (Call / WhatsApp / Book). It hides while the hero buttons or the booking form are on screen, and while the keyboard is open.
- **Booking form:** visible labels, 16 px+ text (no iPhone zoom), 52 px fields, autofill hints, a real 10-digit mobile check, inline errors, day and time lists built from the opening hours (no Sundays, no past times), consent tick box, honeypot instead of "I'm not a robot".
- **Map on tap:** Google Maps loads only when someone presses "Show map".
- **Works without JavaScript:** links, phone numbers, FAQ (`<details>`), address and the form fields are all plain HTML.

## Checked
- Rendered at 375 × 812 (phone) and 1280 × 860 (desktop): no horizontal scrolling, no JavaScript errors, no text under 15 px.
- Booking form: invalid input shows 6 inline messages and moves focus to the first; valid input normalises `+91 98765 43210` to `9876543210` and shows the confirmation.
- Menu opens, moves focus to the first link and closes with Esc; the map loads on tap; `?concern=Acne%20scars` pre-selects the concern.
- JavaScript files pass `node --check`; JSON-LD files parse.
