# F. Measure it, and check it before go-live

## Set up once
1. **Google Search Console**: verify the *Domain* property for medicareskin.com (and medicareskin.in for the move). Submit `sitemap.xml`. After the redirects are live, use *Change of address* on the .in property.
2. **GA4**: keep property `G-VKXB0V10DX`. Load `ga4-events.js`. In *Admin → Events*, mark `click_to_call`, `whatsapp_click` and `generate_lead` as **key events**.
3. **Google Ads**: point final URLs at medicareskin.com; keep conversion `AW-16538695288/gAjTCOqyjrMdEPjsoc49` (fired by `ga4-events.js` on call and WhatsApp taps). Consider separate conversions for calls and WhatsApp.
4. **Bing Webmaster Tools**: import from Search Console.

## Write down the starting numbers (before changes)
| Metric | Where | Today | 30 days | 90 days |
|---|---|---|---|---|
| Google profile calls / month | Business Profile → Performance | | | |
| Google profile website clicks / month | Business Profile → Performance | | | |
| Direction requests / month | Business Profile → Performance | | | |
| Google reviews (count, rating) | Google Maps | 1,085 / 4.8 | | |
| Search clicks / impressions | Search Console → Performance | | | |
| Pages indexed | Search Console → Pages | | | |
| WhatsApp + call taps from the site | GA4 → Key events | | | |
| Booking requests | GA4 `generate_lead` + clinic register | | | |
| Mobile PageSpeed (performance / accessibility / SEO) | pagespeed.web.dev | | | |

Searches worth watching in Search Console (don't chase rankings from your own phone, results are personalised): *dermatologist near Yelachenahalli*, *skin doctor Kanakapura Road*, *skin clinic JP Nagar*, *skin allergy doctor*, *pigmentation treatment*, *laser hair removal Kanakapura Road*, *hair fall treatment JP Nagar*.

## Targets for the new site (mobile)
- PageSpeed Insights, mobile: Performance 85+, Accessibility 95+, Best practices 95+, SEO 100
- Core Web Vitals: LCP under 2.5 s, INP under 200 ms, CLS under 0.1
- No text under 15 px; every tap target at least 44-48 px

## Pre-launch checklist (tick every line)
- [ ] `grep -r "REPLACE_" .` returns nothing on the live files
- [ ] Opening hours identical on the site, Google Business Profile and directories
- [ ] Every page has a unique title (≤60 chars), meta description (≤155), one H1, a self-referencing canonical
- [ ] Rich Results Test: site graph and treatment pages show no errors (search.google.com/test/rich-results)
- [ ] validator.schema.org: no errors
- [ ] `https://medicareskin.com/robots.txt` is the new file; no `Disallow: /` for search or AI search bots
- [ ] `sitemap.xml` lists only live pages and is submitted
- [ ] medicareskin.in/anything → one 301 → medicareskin.com/anything; www and http also one hop
- [ ] A real booking from a phone reaches the clinic (endpoint set in `clinic-config.js`)
- [ ] WhatsApp link preview shows the 1200 × 630 image (paste the URL into WhatsApp to check)
- [ ] Phone test (Android + iPhone): no zoom when tapping form fields; bottom bar never covers a field
- [ ] Keyboard test: Tab through the page, focus ring always visible, menu closes with Esc
- [ ] PageSpeed Insights mobile meets the targets above
- [ ] Privacy policy live and linked from every form
- [ ] No "best / No. 1 / % success / patients treated / testimonials / before-after" anywhere (site, Instagram, Google posts)
- [ ] Every medical page shows "Reviewed by Dr. Sujay M" and a last-reviewed date

## Every month
- Reply to all new reviews; one Google post per week
- Search Console → Pages: fix anything "not indexed" that should be
- Check the 3-4 directories most patients use for hour/address drift
- Add or improve one treatment page based on what patients asked that month

## Brand checks before launch (v2)
- [ ] Logo, favicon and app icons are the designer's vector set (or the interim PNGs from `G-Brand-standard/logo-and-icons/`), and the full logo is at least 140 px wide in the header.
- [ ] Headings show in Cormorant Garamond and text in Jost on a phone (if Georgia or Arial appears, a font path is wrong).
- [ ] The browser console shows no "REPLACE_ values left" warning.
- [ ] Photos in the arch frames are of the clinic; no before/after photos and no doctor's photo used as advertising anywhere on the site.
- [ ] GA4 DebugView shows `whatsapp_click` with `location: whatsapp_button` when the bottom-right button is tapped.
