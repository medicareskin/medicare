# Clinic questions still open

This file covers guides 1 to 12, which are published. Guides 13 to 19 are still drafts: their clinic questions are at the end of each draft in `reading-copies/`, and those are answered before approval.

The twelve guides were approved and switched on with these questions unanswered. None of them blocks a page. Each answer makes a page more specific to this clinic, and specifics (a machine name, a fee, who does the procedure) are what patients look for and what search engines and AI assistants quote.

To add an answer, edit the guide's data file in `nextjs/lib/content/guides/`, have the doctor check the new wording, then run `node scripts/approve-guides.mjs --date=<the day she checked it> <guide>` so the review date moves with the change.

## Check these first

- **Guide 3** discusses fractional CO2 laser at length. The website is unclear on whether the clinic has one. If it does not, say on the page where laser patients are referred.
- **Guide 6** lists six chemical peels. Remove any the clinic does not use.
- **Guide 11**: the table gives usual figures for microneedling and laser toning that are general, not the clinic's own.
- **Fees**: every guide says "fee given after examination" until per-session fees are entered in `nextjs/lib/content/fees.ts`.

## 1. Which laser is safe for Indian skin

`nextjs/lib/content/guides/which-laser-is-safe-for-indian-skin.ts`

- [ ] Which lasers does the clinic have? Make, model and wavelength of each. Add a short "What we use" section; it is the fact patients and AI assistants ask for most.
- [ ] Is a test patch routine before laser on a new patient?
- [ ] Who operates each device, and is the doctor on site during sessions?
- [ ] Does the doctor agree with the wavelength table as written?

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 2. Laser hair reduction: sessions, cost and preparation

`nextjs/lib/content/guides/laser-hair-reduction-sessions-cost-preparation.ts`

- [ ] Fee per session by area (upper lip, chin, underarms, full face, arms, legs, full body). Without rupee figures this guide repeats the gap in the current cost guide. Enter them in lib/content/fees.ts.
- [ ] Is shaving 12 to 24 hours before the clinic's own instruction?
- [ ] Is numbing cream offered, and for which areas?
- [ ] Does the clinic treat patients who are on isotretinoin, and what does the doctor advise them?
- [ ] Which laser is used for hair reduction here?

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 3. CO2 laser or MNRF for acne scars

`nextjs/lib/content/guides/co2-laser-vs-mnrf-acne-scars.ts`

- [ ] Does the clinic have a fractional CO2 laser? The acne scar page asks patients to confirm, while the homepage lists fractional laser. If there is none, retitle this guide around MNRF and say where laser patients are referred.
- [ ] Make and model of the MNRF device and of the fractional laser.
- [ ] Fee range per session for subcision, MNRF and fractional laser.
- [ ] Does the doctor agree with "5 to 7 days" and "1 to 3 days" for downtime on her patients?

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 4. Laser toning for melasma

`nextjs/lib/content/guides/laser-toning-for-melasma.ts`

- [ ] The clinic's own protocol: how many sessions, how far apart, and the maximum in one course.
- [ ] Make and model of the Q-switched laser.
- [ ] Fee per session.
- [ ] Which creams the doctor usually pairs with laser toning (named only as classes on the page, not as a prescription).

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 5. HIFU, RF or MNRF for skin tightening

`nextjs/lib/content/guides/hifu-rf-mnrf-skin-tightening.ts`

- [ ] Which of HIFU, RF and MNRF does the clinic have? Make and model of each.
- [ ] Does the clinic offer botulinum toxin or fillers? The site lists neither. If yes, say so here and tell us, so pages can be written. If no, say where patients are referred.
- [ ] How many MNRF sessions does the doctor plan for tightening, as opposed to scars?
- [ ] Fee per session for each.
- [ ] Add one or two references the doctor trusts.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 6. Which chemical peel for which problem

`nextjs/lib/content/guides/which-chemical-peel-for-which-problem.ts`

- [ ] Which peels does the clinic actually stock and use? Remove any row it does not offer.
- [ ] Fee per peel session, by type if it differs.
- [ ] How long does the doctor prepare skin with creams before a first peel?
- [ ] Does the doctor do peels in pregnancy, and which? The draft says only "tell the doctor".

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 7. Microneedling: clinic or derma roller

`nextjs/lib/content/guides/microneedling-clinic-vs-derma-roller.ts`

- [ ] Which microneedling device does the clinic use (pen or roller, make and model)?
- [ ] Usual number of sessions and gap at this clinic.
- [ ] Does the clinic combine microneedling with PRP for scars?
- [ ] Fee per session.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 8. Hormonal and cystic acne in adults

`nextjs/lib/content/guides/hormonal-cystic-acne-adults.ts`

- [ ] This guide names classes of prescription medicine. The doctor should confirm each line and remove any she does not prescribe.
- [ ] How long after isotretinoin does the doctor advise avoiding pregnancy? The draft says "a period after it"; put her advice in.
- [ ] Does the clinic arrange hormone tests and scans, or refer to a gynaecologist or endocrinologist?
- [ ] Add an Indian reference on steroid-cream misuse and acne if the doctor has one she trusts.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 9. Hair fall: minoxidil, finasteride or PRP

`nextjs/lib/content/guides/hair-fall-minoxidil-finasteride-prp.ts`

- [ ] This guide names minoxidil and finasteride. The doctor should confirm each statement and add or remove anything she would say differently to patients.
- [ ] Does the clinic do hair transplants, or refer? Say which on the page.
- [ ] Fee per PRP and per GFC session.
- [ ] Which blood tests does the doctor usually order for hair fall?

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 10. Eczema, psoriasis or fungal infection

`nextjs/lib/content/guides/eczema-psoriasis-or-fungal-infection.ts`

- [ ] Does the clinic do skin scrapings (KOH) on site?
- [ ] Does the clinic offer light therapy for psoriasis, or refer?
- [ ] The doctor's own advice on washing clothes and treating family members, to replace the general line.
- [ ] A sentence in the doctor's words on how often she sees steroid-modified fungal infection. It is the most locally relevant point on the page.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 11. Downtime, pain and aftercare by procedure

`nextjs/lib/content/guides/downtime-pain-aftercare-by-procedure.ts`

- [ ] Every figure in the table against the clinic's own practice. Five rows copy the homepage; microneedling and laser toning are general figures.
- [ ] When may patients wash their hair after PRP?
- [ ] Is numbing cream used for each procedure listed as numbed?
- [ ] Which sunscreen strength does the doctor tell patients to use: SPF 30 or SPF 50?
- [ ] The clinic number patients should call after hours, if different from the main line.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.

## 12. What to ask before laser treatment

`nextjs/lib/content/guides/what-to-ask-before-laser-treatment.ts`

- [ ] This clinic's own answers to the ten questions, especially: who operates the laser, is a test patch routine, and the make and model of each machine. Publishing them under the table would make this the most useful page on the site.
- [ ] Does the clinic sell prepaid packages? If so, its terms for stopping early.
- [ ] The doctor's view on the "chain or independent" paragraph. It is written to avoid any comparison with other providers.

- [ ] The doctor's own note, two or three sentences, for `doctorNote`. It appears near the top of the page under her name.
