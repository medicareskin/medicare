# A1. Changes to index.html (current medicareskin.in build)

Everything below was checked on the live page on 9 Dec 2026 (phone 375 px and desktop 1366 px).
Do these on the current site now; the same fixes are already built into the new templates in `C-New-pages-and-components`.

**Order:** 1 → 5 are the important ones. Wording for every claim is in `D-Content-and-compliance/claims-rewrite.md`.

---

## 1. `<head>` — title, description, canonical, previews, schema
Replace the head block with **A5-head-tags.html** and paste **A6-schema-for-current-site.json** into its JSON-LD script.

What that fixes:
- Title was 79 characters and started with "India's No 1…" (cut off in Google, and a claim the NMC guidelines now bar).
- Meta description was 206 characters (cut off at ~155).
- No `<link rel="canonical">`.
- `og:image` was a relative path to a small `.webp` logo → broken or tiny WhatsApp/Facebook previews.
- Schema `image` was a relative URL (invalid), the map pin in the schema was **307 m away** from the Google Maps pin, the hours said 7:30 pm while Google says 6 pm, and there was no doctor entity or `sameAs` links.
- The `Content-Security-Policy` meta tag allows everything (`'unsafe-inline' 'unsafe-eval' https:`), so it protects nothing. Delete it.

## 2. Remove the 5-second pop-up
See **A2 §1**. Until then, **A4-patch.js** stops it.

## 3. Hero section (top of the page)

| Find (visible text) | Replace with |
|---|---|
| `BANGALORE'S #1 SKIN & HAIR CLINIC • 18+ YRS EXP` | `Dermatology clinic, in practice since 2005` |
| H1 `India's Premier Skin & Cosmetic Clinic` + script line `Clearer Skin, Healthier Hair` | H1: `Dermatologist in Yelachenahalli, Kanakapura Road` (one line of text, no script font) |
| `Doctor-led medical and aesthetic dermatology by Dr. Sujay M (MBBS, DDVL) with 18+ years of clinical mastery. Personalized, US FDA-approved solutions for acne scars, laser hair removal, hair restoration & anti-aging at Kanakapura Road, Bangalore.` | `Skin, hair and nail care by Dr. Sujay M (MBBS, DDVL), practising since 2005. Two minutes' walk from Yelachenahalli Metro, Kanakapura Road.` |
| `Average response: Under 5 mins during clinic hours` | `We reply on WhatsApp during clinic hours.` |
| Stats: `18+ Yrs Clinical Mastery` · `15,000+ Happy Patients` · `99% Success Rate` · `4.9 ★ Google Rating` | Four factual tiles: `MBBS, DDVL` · `Since 2005` · `KMC Reg. No. ____` · `2 min from Yelachenahalli Metro` |

Also in the hero:
- Remove the `★ 4.9` badge and the `.fauna-hero-v2__mobile-card-trusted` pill from the doctor photo (the pill covers the name plate on phones).
- Replace `img/dr-sujay.webp` with a plain portrait. The current image has `OPD TIMING Monday to Saturday : 10AM - 7PM` printed on it, which contradicts the website (7:30 pm) and Google (6 pm), and can't be read by search engines or screen readers.
- On phones the hero photo (`banner3.webp`, 1290 × 712) is stretched to 375 × 1186 behind a dark overlay. Either drop it on phones or serve a portrait crop:

```html
<picture>
  <source media="(max-width: 767px)" srcset="img/banner3-mobile-750x1400.webp" width="750" height="1400">
  <img class="fauna-hero-v2__bg-img" src="img/banner3.webp" width="1290" height="712"
       alt="" fetchpriority="high" decoding="async">
</picture>
```
(`alt=""` because it is a background picture; the old alt "Medicare Skin and Hair Clinic Bangalore" was keyword stuffing.)

## 4. Hero form `#heroTriageForm`

- Title `Instant Consultation` / `Doctor Assessment in 60 Secs` → `Request an appointment` / `We call you back to confirm a time.`
- Delete the `Sunday Slot` time button (Google shows Sunday closed; the footer says "by prior appointment"). Decide once, then show it the same way everywhere.
- Replace `4 PM – 7:30 PM` with the real closing time once decided (Google says 6 pm).
- Give the name and phone fields **visible labels** (today only placeholders, which disappear while typing):

```html
<label class="fauna-triage-label" for="triageName">Your name</label>
<input class="fauna-triage-input" id="triageName" name="firstname" type="text"
       autocomplete="name" autocapitalize="words" required>

<label class="fauna-triage-label" for="triagePhone">Mobile number (WhatsApp)</label>
<input class="fauna-triage-input" id="triagePhone" name="phone" type="tel"
       inputmode="tel" autocomplete="tel" placeholder="98765 43210" required>
```
- Replace `100% Doctor Confidential • Zero Waiting Line` with the consent line below (section 6).

## 5. Booking modal `#modalAppointmentForm`

- Delete the **Last Name** field (fewer fields = more bookings; first name is enough to call back).
- Add visible labels (same pattern as above) and `autocomplete="given-name"` / `autocomplete="tel"`.
- Shorter time labels so they fit the box: `10–11 am`, `11 am–12 pm`, `12–1 pm`, `1:30–3 pm`, `3–4:30 pm`, `4:30–6 pm` (drop `6–7:30 pm` if the clinic closes at 6).
- Add `min` to the date field (A4 does it in JavaScript) and stop offering Sundays if closed.
- Load reCAPTCHA only when someone starts the form (it is a large download on every visit today):

```html
<!-- REMOVE: <script src="https://www.google.com/recaptcha/api.js" async defer></script> -->
<script>
  (function () {
    var loaded = false;
    document.addEventListener("focusin", function (e) {
      if (loaded || !e.target.closest || !e.target.closest("#modalAppointmentForm, #heroTriageForm")) return;
      loaded = true;
      var s = document.createElement("script");
      s.src = "https://www.google.com/recaptcha/api.js";
      s.async = true; s.defer = true;
      document.head.appendChild(s);
    });
  })();
</script>
```
(Better still: drop the "I'm not a robot" box and rely on the honeypot `b_website` plus server-side rate limiting, or use an invisible check such as Cloudflare Turnstile.)

## 6. Consent line (both forms) — needed for the DPDP Act

Put this just above each submit button:

```html
<label class="mq-consent" style="display:flex;gap:10px;align-items:flex-start;font-size:14px;line-height:1.45;margin:12px 0;">
  <input type="checkbox" name="consent" value="yes" required style="width:22px;height:22px;flex:none;margin-top:2px;">
  <span>I agree that Medicare Skin &amp; Cosmetic Clinic may use my name, number and concern to arrange this appointment.
  <a href="/privacy-policy/">Privacy policy</a></span>
</label>
```
There is no privacy policy page on medicareskin.in today. Create one before collecting more leads (outline: `D-Content-and-compliance/privacy-notice-snippets.md`).

## 7. Treatment cards

Today every card ends like this:
```html
<a href="javascript:void(0)" class="medicare-service-card__btn trigger-booking-modal" data-concern="Acne Scar Treatment">
  <span>Book Treatment</span> <i class="fa-solid fa-arrow-right"></i>
</a>
<a onclick="return gtag_report_conversion(this.href);" href="https://wa.me/919242855707?text=..." target="_blank"
   class="medicare-service-card__btn-wa" title="WhatsApp Enquiry"><i class="fa-brands fa-whatsapp"></i></a>
```
Change to:
```html
<button type="button" class="medicare-service-card__btn trigger-booking-modal" data-concern="Acne Scar Treatment">
  <span>Book</span>
</button>
<a href="https://wa.me/919242855707?text=Hello%2C%20I%20have%20a%20question%20about%20acne%20scar%20treatment."
   target="_blank" rel="noopener" class="medicare-service-card__btn-wa"
   aria-label="Ask about acne scar treatment on WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
```
- `<button>` instead of `javascript:void(0)` links (keyboard and screen-reader friendly). Check that main.js still finds `.trigger-booking-modal` (it does — it uses the class).
- Remove `onclick="return gtag_report_conversion(...)"` everywhere and load `F-Tracking-and-checks/ga4-events.js` instead (one listener tracks every WhatsApp and call tap).
- Replace the claims on the cards (`Visible 70-85% scar reduction`, `Painless, permanent reduction`, `resolve recurrent skin infections permanently`, `US FDA Approved`, `Zero downtime`) — exact replacements in `D-Content-and-compliance/claims-rewrite.md`.
- When the treatment pages go live, add a link on each card title, e.g. `<a href="/acne-scar-treatment/">Acne Scar Treatment</a>`.
- Patients' Google reviews mention **skin allergy**, **pigmentation** and **hair fall** most. "Pigmentation", "Acne & Active Breakouts" and "Botox & Fillers" are in the form but have no card. Add cards for skin allergy and pigmentation first.

## 8. Doctor section `#doctor`

- `MEET YOUR DERMATOLOGIST` appears twice (above the photo and above the name). Keep one.
- Delete `one of Bangalore's most esteemed and trusted dermatologists` and `South Bangalore's premier center`.
- Replace the credentials grid (`15,000+ Treated Successful Clinical Cases`, `4.9 / 5.0 Rating 500+ Verified Google Reviews`) with: Qualifications · Karnataka Medical Council Reg. No. · In practice since 2005 · Languages · Consultation fee.
  - The numbers were also inconsistent: "500+ Patients" next to the photo, "15,000+" in the stats, and Google actually shows **4.8 from 1,085 reviews** (not 4.9 / 500+).

## 9. Reviews section `#reviews` → link to Google instead of testimonials

The NMC guidelines (6 Oct 2026) bar promotional patient testimonials and success stories. Replace the carousel content with:

```html
<section id="reviews" class="fauna-reviews section-py">
  <div class="container" style="max-width:820px;text-align:center;">
    <h2 class="fauna-reviews__title">Patient reviews</h2>
    <p class="fauna-reviews__desc">Read what patients say about their visits, or leave a review, on our Google Business Profile.</p>
    <a class="fauna-btn fauna-btn--outline fauna-btn--md" href="https://www.google.com/maps?cid=13339308734151430524"
       target="_blank" rel="noopener">Read reviews on Google</a>
  </div>
</section>
```
Keep `id="reviews"` so the menu link still works.

## 10. Location section

- Hours: show the one agreed set everywhere (see `E-Local-SEO/nap-and-hours-master.md`).
- The embedded Google map loads on every visit. Load it on tap instead:

```html
<div class="mq-map" style="position:relative;min-height:300px;border-radius:16px;overflow:hidden;background:#efe7ee;display:grid;place-items:center;">
  <button type="button" class="fauna-btn fauna-btn--outline fauna-btn--md" id="mqShowMap">Show map</button>
</div>
<script>
  document.getElementById("mqShowMap").addEventListener("click", function () {
    var box = this.parentElement, f = document.createElement("iframe");
    f.src = "https://www.google.com/maps?q=12.8943407,77.5712319&z=17&output=embed";
    f.title = "Map showing Medicare Skin & Cosmetic Clinic";
    f.loading = "lazy";
    f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;";
    box.innerHTML = ""; box.appendChild(f);
  });
</script>
```
- `Get Directions` link → `https://www.google.com/maps/dir/?api=1&destination=12.8943407,77.5712319` (opens turn-by-turn on phones).

## 11. FAQ

- FAQ 1 answer says treatments are "completely safe" with "zero adverse effects". Replace with: *"Treatments are done or supervised by Dr. Sujay M. Every procedure has some risk, usually short-lived redness, swelling or darkening. You are told the risks for your skin type before you decide."*
- Add `aria-expanded` / `aria-controls` to `.fauna-faq-item__trigger` (A4 does it; or switch to `<details><summary>` as in the new templates).

## 12. Footer

- Treatment links and the 22 "Areas served" chips are `javascript:void(0)` links that open the booking pop-up. Search engines can't follow them and it reads like keyword stuffing. Make treatment links real URLs (when pages exist) and show areas as plain text: *"Patients come from Yelachenahalli, Konanakunte, JP Nagar, Kumaraswamy Layout, Uttarahalli and Banashankari."*
- Add links: Privacy policy, Instagram (`https://www.instagram.com/medicareskinclinic/`), Google reviews, Practo profile.
- Email: use a domain address (`info@medicareskin.com`) instead of the Gmail address, and use the same one everywhere.
- Remove `South Bangalore's premier…` and `US FDA Approved` from the footer blurb.
- Add: *"Medical information on this site is reviewed by Dr. Sujay M (MBBS, DDVL), KMC Reg. No. ____."*

## 13. Images

| File | Today | Make it |
|---|---|---|
| `skin-tightening-01.webp` | 2500 × 2500, **435 KB**, shown at 334 × 200 | 800 × 480, about 35 KB |
| `acne-scar-treatment.webp` | 2500 × 2500, **194 KB** | 800 × 480, about 35 KB |
| `Growth-Factor-Therapy`, `Dandruff`, `Premature-Grey-Hair`, `Unwanted-Facial-Hair`, `Bacterial-Fungal-Skin-Infections`, `Eczema` (.webp) | 300 × 300, stretched to 334 px wide → blurry on phones | 800 × 480 from the original photos |
| `Laser-Hair-Removal`, `Chemical-Peel`, `Vitiligo-Surgery-1` (.webp) | 600 × 600 | 800 × 480 |
| `cropped-Medicare-Logo.webp` | 300 × 204 shown at 62 × 42 | SVG logo (sharp at every size) |

- Add `width` and `height` to **all 19 `<img>` tags** (none have them; the page jumps while loading).
- Command line: `cwebp -q 75 -resize 800 0 in.jpg -o out.webp`, or drag files into squoosh.app (WebP, quality 75, width 800).

## 14. Icons (optional, saves ~100 KB+)
Font Awesome's full stylesheet and three font files load for about 15 icons. Either use Font Awesome's subsetting, or swap to inline SVG icons like those in `C-New-pages-and-components/page-home.html`.

## 15. Floating calendar button
`a.fauna-floating-whatsapp.medicare-floating-wa` duplicates the bottom bar and covers text. Delete it from the HTML (A3 hides it meanwhile).
