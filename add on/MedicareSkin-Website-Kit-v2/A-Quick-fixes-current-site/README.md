# A. Quick fixes for the site that is live today (medicareskin.in)

Use these while the multi-page site (folder C) is being built. Most take minutes.

| File | What it is | Time |
|---|---|---|
| `A3-patch.css` | Drop-in CSS keyed to the current class names. Fixes tap sizes, 16 px form text (no iPhone zoom), tiny labels, three contrast failures, the floating button over text, the overlapping "Trusted Clinic" pill, the 3 + 1 stats grid, and turns the one-card treatments carousel into a list on phones. | 10 min |
| `A4-patch.js` | Drop-in JS: stops the 5-second pop-up, adds labels/aria for screen readers, inline form errors instead of `alert()`, real 10-digit mobile check, stops carousels moving under a finger. | 10 min |
| `A5-head-tags.html` | Corrected `<head>`: title, description, canonical, link previews, icons, fonts. | 20 min |
| `A6-schema-for-current-site.json` | Corrected structured data (absolute URLs, Google Maps pin, hours, doctor, sameAs). Paste into the JSON-LD script in A5. | 5 min |
| `A1-index-html-changes.md` | Exact edits to index.html (claims, forms, consent, cards, reviews, map, footer, images). | 2-4 h |
| `A2-main-js-changes.md` | Exact edits to main.js (delete the pop-up, inline validation, one hours object, carousel motion, tracking). | 1 h |

**Tested:** A3 + A4 were injected into the live page in a real browser on 9 Dec 2026 (phone size). Before/after screenshots are in `preview/current-site/`. During the test, real form submissions were blocked, so no test enquiry reached the clinic.

**Placeholders:** search all files for `REPLACE_` (registration number, door number, fee, hours).

**After the move to medicareskin.com** (folder B), these patches are no longer needed: the new templates in folder C already include every fix.

**Brand standard (v2):** the error and focus colours in `A3-patch.css` now use the brand standard's values (`#A3242B`, `#8D096E`). The current .in page is not re-skinned in the brand look, because it will redirect to medicareskin.com, where the brand-edition pages in folder C go live.
