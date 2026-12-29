# Advertising-rule checklist for every change

On 6 October 2026 the National Medical Commission issued Guidelines on
Ethical Advertising and Public Communication (Public Notice
R-13014/01/2024-Ethics), in force immediately. They cover websites, social
media, search and platform promotion, listings and AI-generated content,
and they apply when an agency or developer acts for the doctor (clause 4.4).

This checklist is a reading of the notice for the purposes of this project.
It is not legal advice. The clinic's counsel should confirm it, and the
doctor signs off every change.

Text of the notice:
https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf

## Before publishing a page, a listing, a post or an ad

| Check | Clause | Pass means |
| --- | --- | --- |
| No superlative or guarantee | 8.1(iii) | None of: best, No.1, number one, 100% success, guaranteed, miracle |
| No unverifiable superiority | 8.1(ix) | None of: top, leading, superior, unless backed by a named, checkable source |
| No comparison with other providers | 8.1(ix); 8.3(ii) for institutions | Nothing that runs down salons, chains or other clinics |
| No testimonial, patient story or shared review | Explanation V, 8.1(v) | No quotes, star ratings, review screenshots or "patient stories" |
| No before-and-after image | 8.1(v) | None used to show a result. Scientific or educational use needs anonymised consent |
| No patient is identifiable | 6.4, 7.4 | No face, name, record or detail without the safeguards the notice requires |
| No offer that solicits | 8.1(x) | No discount, coupon, limited-time price, contest, cashback, referral reward or free procedure that encourages unnecessary care or solicits patients. The safe reading is none at all |
| Fees are factual | 8.1(x), 8.2(ii) | A fee or range, what it covers, nothing else |
| Identity is shown | Explanations III, IV | Doctor's name, qualifications, registration status and number on the page |
| AI use is marked | 7.2 | Any AI-generated text or image carries a mark; none is used for a promotional campaign, a testimonial or a patient image |
| Paid promotion is disclosed | 8.1(xi) | Sponsored posts and paid placements say so |
| Nothing is manipulated | 8.1(xii) | No bought links, fake listings, review schemes or tactics meant to give a false impression of standing |

## What is clearly permitted

- Name, location, contact details, departments, facilities and equipment,
  stated as fact.
- Qualifications, registration and areas of practice.
- Public declaration of charges.
- Announcements of a new practice, a change of address or hours, a
  temporary absence.
- Health education for patients, without guarantees of cure.

That list is the whole strategy in this pack: accurate facts, published
fees, named equipment, patient education and consistent listings.

## Where the current site needs a look

| Where | Wording seen in December 2026 | Clause to check |
| --- | --- | --- |
| `/blog/acne-scar-treatment-cost-bangalore/` | "Superior" in a heading; "halves the total number of visits"; other clinics called "exorbitant aesthetic chains" | 8.1(ix) |
| `/blog/hydrodermabrasion-versus-facial/` | Title says medical treatment "outperforms" salon facials | 8.1(ix) |
| `/blog/chemical-peels-vs-salon-bleaching/` | Title says it "delivers lasting radiance" | 8.1(iii), 8.1(ix) |
| `/blog/science-of-glass-skin-radiance/` | "Beauty secrets"; "poreless, translucent"; "harsh salon bleaching" | 8.1(iii), 8.1(ix) |
| All 17 guides | If any was drafted with an AI tool, it needs a mark | 7.2 |
| Directory descriptions | Drlogy calls the doctor "a best Dermatologist in JP Nagar" | 4.4 if the clinic supplied it; ask for removal either way |

## Automatic guards in the code pack

- `buildMetadata()` logs a warning in development when a title or
  description contains a restricted word.
- `scripts/seo-audit.mjs` warns on restricted words in titles,
  descriptions, H1s and H2s, and on any rating or review markup.
- No template renders a testimonial, a rating or a before-and-after image.
- `ReviewedBy` prints the doctor's name, qualifications and registration
  number, and an AI-assistance line when `aiAssisted` is set.

## Sign-off

| Date | Page or listing | Change | Checked by | Approved by (doctor) |
| --- | --- | --- | --- | --- |
| | | | | |
