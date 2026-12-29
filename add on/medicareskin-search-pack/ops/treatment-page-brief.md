# Brief for rewriting the 20 treatment pages

The current pages are careful and correctly reviewed, and they could
describe any dermatology clinic. An answer engine cites a page for a fact it
cannot get elsewhere; a patient chooses a clinic that tells them what will
happen and what it costs. This brief turns each page into that.

Write for the patient first. Google's guide for generative AI features says
plainly that rewriting "for AI", chunking and special markup bring no
advantage. Specific, accurate, well-organised pages do.

## The page, top to bottom

| # | Block | Rule | Source today |
| --- | --- | --- | --- |
| 1 | H1 | The treatment in the patient's words: "Acne scar treatment", not "Acne Scar Revision" | Exists; simplify |
| 2 | Direct answer | 40 to 60 words. What it is, who it suits, how many sessions, how long recovery takes. No adjectives | Missing on most pages |
| 3 | Quick facts | Sessions, gap, downtime, fee range, who performs it (`QuickFacts`) | On the homepage for 5 procedures; missing from the pages |
| 4 | How it is done here | The technique and the device by make and model. One short paragraph per technique | Missing: no device is named anywhere on the site |
| 5 | Who it suits, who it does not | Include skin types, pregnancy, medicines, keloid tendency | Partly present |
| 6 | What to expect | Before, during, after, in order. Times in minutes and days | Thin |
| 7 | Risks | Named, with how common. Always the pigment risk for Indian skin | Present; keep |
| 8 | Fee | The range and what moves it. "Given in writing after examination" as the closing line, not the only line | Missing |
| 9 | Questions | 5 to 8, in the words patients use. First sentence is the answer | 2 to 5 today |
| 10 | References | 2 or 3, each a working link | Named, often unlinked |
| 11 | Related guides | Automatic (`RelatedGuides`) | Missing |
| 12 | Reviewed by | Name, qualifications, registration number, date (`ReviewedBy`) | Present; keep |

Length follows content. 700 specific words beat 1,500 general ones.

## Wording rules

- **Numbers over adjectives.** "3 to 6 sessions, 4 to 6 weeks apart" rather
  than "multiple sessions tailored to you".
- **No claims the NMC guideline restricts:** best, top, leading, No.1,
  superior, guaranteed, permanent, 100%, miracle. Nothing comparative about
  other clinics, salons or chains.
- **No promise of outcome.** "Scars improve; they are not erased" is both
  compliant and more persuasive than a promise.
- **Brand names only if the clinic owns the device.** "HydraFacial" is a
  trademark; if the machine is another make, the page says
  "hydrodermabrasion".
- **One name per thing** across the site. The homepage says "Acne and
  pimples" where the treatments hub says "Acne Treatment"; pick the
  patient's phrase and use it in the menu, the H1 and the links.
- **Dates mean something.** Change "last reviewed" only when the doctor has
  reviewed the page, and change the row in `lib/content/registry.ts` on the
  same day.

## Fix these first

| Page | Problem | Fix |
| --- | --- | --- |
| `/treatments/skin/acne-scar-treatment/` | Asks patients to confirm whether fractional CO2 laser is available; the homepage lists fractional laser as offered | State which devices the clinic has. Remove the line or the homepage claim |
| `/treatments/skin/acne-scar-treatment/` | "Multiple sessions may be needed"; the homepage says 3 to 6 sessions, 4 to 6 weeks apart, redness for 2 to 5 days | Move the homepage figures onto the page |
| `/blog/acne-scar-treatment-cost-bangalore/` | Title promises cost; the page gives no rupee figure. Sessions are "3 to 5" in one place and "3 to 6" in another | Add the range from `lib/content/fees.ts`; use one session figure |
| `/fees/` | Five procedure rows read "given after examination" | Replace the table with `FeeTable` once fees are entered |
| `/doctors/dr-sujay-m/` | "Qualified 2005" is ambiguous; no years in practice, memberships or register link | A dated timeline: MBBS year, registration year, DDVL year, posts held, practising since |
| `/about/` | No founding year, no photographs of the clinic or its equipment | Add both. Premises and equipment are factual and permitted |
| Homepage | "Skin tightening" links to a fees anchor; "Warts, skin tags and moles" links to mole evaluation | Link to the two new pages once they are live |

## A worked opening, as a pattern

For the acne scar page. Figures are the clinic's own, from its homepage;
the devices are left blank for the clinic to fill.

> **Acne scar treatment**
>
> Acne scars are treated by combining subcision, microneedling
> radiofrequency and fractional laser, chosen by the type of scar. Most
> people need 3 to 6 sessions, 4 to 6 weeks apart, with redness for 2 to 5
> days after each. Scars improve gradually; they are not erased.
>
> | Usual sessions | Gap | Downtime | Fee per session |
> | --- | --- | --- | --- |
> | 3 to 6 | 4 to 6 weeks | Redness for 2 to 5 days | ₹____ to ₹____ |
>
> **How it is done here.** Rolling scars are released with subcision.
> Boxcar and mixed scars are treated with microneedling radiofrequency
> using the ________. Fractional laser resurfacing is done with the
> ________.

## Order of work

Rewrite in order of search demand and fee value: acne scars, laser hair
reduction, pigmentation and melasma, hair fall and PRP, chemical peels,
acne, then the medical dermatology pages. Two pages a week is a realistic
pace for a practising doctor to review.
