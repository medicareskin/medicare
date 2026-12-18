# C. New pages and components for medicareskin.com (brand edition)

Built on the clinic's brand standard, **"Quiet luxury, medical precision"**: ivory grounds, midnight-indigo type, orchid-plum buttons, thin champagne hairlines, Cormorant Garamond + Jost, square cards and arch-topped frames. Brand details and how each rule maps to code: `G-Brand-standard/README.md`.

Open any `page-*.html` from this folder in a browser to see it working. Screenshots: `preview/new-design/`. Tip: fonts load best through a local web server (`python3 -m http.server` in the kit folder, then open `http://localhost:8000/C-New-pages-and-components/page-home.html`).

## What's here

| File | Purpose |
|---|---|
| `page-home.html` | Homepage in the brand standard's order. Each block marked `COMPONENT:` can be copied on its own. |
| `page-treatment-template.html` | Treatment page (sample: acne scars). Copy it for every treatment in `page-plan.csv`. **Sample medical text: Dr. Sujay must approve it.** |
| `page-doctor-profile.html` | `/dr-sujay-m/`: qualifications, registration, what she treats, hours, FAQ. Directory facts only. |
| `page-fees.html` | `/fees/`: consultation fee, usual sessions, gap, downtime and fee per session. The table turns into cards on phones. |
| `page-contact.html` | `/contact/`: address, hours, open-now line, directions from the metro, map on tap. |
| `medicare.css` | All styles, mobile first, one file, no framework. Section 1 holds the brand tokens under their brand names (`--midnight-indigo`, `--orchid-plum` ...). |
| `medicare.js` | All behaviour, no libraries: header logo swap, menu, open-now line, hours table, booking form, WhatsApp button, map on tap. |
| `clinic-config.js` | **One place** for phone, WhatsApp, address, map pin, opening hours, closed dates, booking time windows and form endpoint. |
| `schema-site-graph.json` / `schema-treatment-page.json` | Structured data (clinic + doctor + website; treatment page). The new pages carry their own small graph in the `<head>`. |
| `page-plan.csv` | 20 pages to build: URL, H1, title (60 characters or fewer), description, searches to target, and which template to copy. |
| `fonts/` | Cormorant Garamond (variable + italic) and Jost (variable), Latin, about 88 KB in all. SIL Open Font Licence. |
| `img/` | Interim logo files made from the clinic's JPEG master (colour, reversed ivory, lotus mark, 512 px logo) and the link-preview image. |
| `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Icons from the lotus. Put them at the web root. |

## Going live
1. Put the files at the web root: `/medicare.css`, `/medicare.js`, `/clinic-config.js`, `/fonts/...`, `/img/...`, `/favicon.ico` and the icons.
2. In the HTML change relative paths (`medicare.css`, `fonts/...`, `img/...`) to root paths (`/medicare.css` ...). Remove the demo line that loads `../F-Tracking-and-checks/ga4-events.js` and load `/js/ga4-events.js` instead.
3. Set `bookingEndpoint` in `clinic-config.js` to the form handler on medicareskin.com (field names already match today's `formController2.php`: `firstname`, `phone`, `concern`, `appointment_date`, `appointment_time`, honeypot `b_website`, plus new `consent`). With no endpoint, the form hands the details to WhatsApp.
4. Replace every `REPLACE_` value (yellow on screen). The browser console warns if any are left.
5. **Logo:** the PNGs in `img/` are interim. Ask the designer for the vector set the brand standard lists (full colour, one-colour indigo, reversed ivory, lotus-only) and swap them in at the same sizes.
6. **Photos:** the arches hold placeholders. Hero: a photograph of the clinic (reception or consultation room) in soft daylight, 1040 x 1300. Doctor profile: Dr. Sujay decides whether a plain identification portrait appears; do not use a doctor's photo in the hero or in ads (NMC guidelines bar its use for self-advertisement). If a portrait is published, add `"image"` back to the doctor in the schema.
7. Keep the site-wide `<script type="application/ld+json">` block on every page; add each page's own block. Test with Google's Rich Results Test and validator.schema.org.

## Design rules, so changes stay on brand
- **Colour 60 / 25 / 10 / 5:** ivory and porcelain grounds, midnight-indigo (headings, booking band, footer), orchid-plum (buttons, links, one accent word), champagne-gold (hairlines, icons, numerals only). Never a plum-to-indigo gradient, never pure black.
- **Type:** Cormorant Garamond for headlines, treatment names and FAQ questions, set large and light; one italic word per headline at most. Jost for everything else. Eyebrow labels and buttons in capitals with wide tracking. Two families only.
- **Shape:** square cards with 1px borders, no drop shadows; buttons and fields 2 px corners; arch-topped frames for photographs.
- **Buttons:** primary plum with ivory capitals; secondary 1 px indigo outline; text links plum with a champagne underline.
- **Icons:** thin line, 1.25 px stroke, champagne or indigo. Icons that do a job on their own (menu, FAQ plus) are indigo so they stay visible.
- **Header:** sticky on ivory: logo left, menu centre, Book right. The full logo shows at the brand minimum (140 px wide, clear space = height of the "M"); on scroll the header slides up to a slim bar with the lotus mark. It uses `position: sticky` with a negative top, so nothing on the page jumps.
- **WhatsApp:** a button bottom right, with the word "WhatsApp" and a plain chat icon (no third-party logo). It stays out of the way while the page's own call and WhatsApp links or the booking form are on screen, and while the keyboard or the menu is open.
- **Facts, not claims:** qualifications, registration, years in practice, fees, sessions, downtime and risks. No "best", "No. 1", patient counts, success rates, testimonials or before/after photos (NMC guidelines, 6 Oct 2026).

## Where the pages differ from the brand standard, and why
| Brand standard | In these templates | Why |
|---|---|---|
| Before/after section (with consent) | "Your treatment plan", four steps | The NMC guidelines (6 Oct 2026) bar before/after images in promotion, and patient consent doesn't make them permissible. |
| Testimonials on orchid-mist | Orchid-mist panel linking to the clinic's Google reviews | Promotional testimonials are barred by the same guidelines. |
| Press / accreditation strip | Credentials strip: qualifications, training, years in practice, nearest metro | There is no press coverage to show; add a real accreditation only if the clinic holds one. |
| Hero portrait | Clinic photograph | A doctor's photograph used for self-advertisement is barred. |
| Headline "Expert dermatology..." | "Doctor-led dermatology. Naturally refined results." | "Doctor-led" is a fact; "Expert" is self-praise. The H1 also carries "Dermatologist in Yelachenahalli, Kanakapura Road" for local search. |
| Champagne-ink for small gold text | Slightly deeper shade (`--champagne-ink-deep`) on sand and mist | Champagne-ink is under 4.5:1 on those two backgrounds. |

## Checked on 17 Dec 2026
- All five pages render at 375 x 812 (phone) and 1280 x 860 (desktop) with no horizontal scrolling and no JavaScript errors.
- HTML validated (html-validate), CSS validated (csstree), and an automated accessibility check (axe-core, WCAG 2.2 AA rules) found no problems on any page at either size.
- The header slides up and swaps to the lotus mark with a layout-shift score of 0.
- Brand colours, type families, spacing and radii in `medicare.css` match `G-Brand-standard/brand-tokens.json` exactly.
- Booking form: invalid input shows inline messages and moves focus to the first; the WhatsApp button hides while typing; valid input normalises `+91 98765 43210` to `9876543210` and shows the confirmation. `?concern=Acne%20scars` pre-selects the concern.
