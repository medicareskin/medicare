# Facts the clinic must confirm

Everything in this pack that could not be verified from the public site is
listed here. Until an item is answered, the code leaves that fact off the
page. Nothing here is urgent for the developer; all of it is urgent for the
listings work in `ops/`.

## A. The master facts (answer these first)

| # | Question | Why it is open | Where the answer goes |
| --- | --- | --- | --- |
| 1 | What is the consultation fee? | Website says ₹700. Practo and SecondMedic say ₹1,000. Drlogy says ₹350 | `lib/clinic.ts` → `consultationFeeINR`; every listing |
| 2 | What are the hours? | Website: Mon to Sat 10 am to 6 pm. Drlogy: until 8:30 pm. SecondMedic: 10 am to 2 pm | `lib/clinic.ts` → `hours`; `lib/content/kn.ts` → `hours`; every listing |
| 3 | In which year did Dr. Sujay begin practising dermatology? | Website: "qualified in 2005" and "18+ years". Directories: 17 years and 24 years | `lib/clinic.ts` → `doctor.practisingSince`. Publish "practising since YYYY", which never goes stale |
| 4 | Year of MBBS, year of DDVL, year of council registration? | The profile page puts 2005 beside the MBBS; the About page puts 2005 beside the dermatology qualification; Clinicspots lists registration in 2002 | `lib/clinic.ts` → `doctor.qualifications[].year`, `doctor.registration.year` |
| 5 | Was 700, 1st Floor, 24th Main Road, JP Nagar 2nd Phase a former address? When did the clinic move? | Drlogy and Clinicspots still show it | `ops/directory-fix-list.csv` |
| 6 | Does Dr. Sujay still consult at Sparsha Ortho Derma Clinic, Jayanagar? | Clinicspots and SecondMedic list it as a second practice | If yes, say so on the doctor profile. If no, have it removed |
| 7 | In which year was the clinic founded? | The site gives none. Drlogy says 2005 | `lib/clinic.ts` → `foundingYear` |
| 8 | Which professional bodies is Dr. Sujay a member of? | The site lists none. One directory profile lists the Bangalore Dermatological Society, IADVL and the AAD | `lib/clinic.ts` → `doctor.memberships` |
| 9 | Which online profiles are correct and controlled by the clinic? | Needed for `sameAs`; only accurate profiles belong there | `lib/clinic.ts` → `clinic.sameAs`, `doctor.sameAs` |
| 10 | Paths of the logo and the doctor's portrait in `/public` | Not readable from outside | `lib/clinic.ts` → `logoPath`, `doctor.imagePath` |

## B. Fees for the five signature procedures

The homepage says "fee per session for each procedure, so you can plan" and
then shows "Given after examination" five times. Enter a real range per
session in `lib/content/fees.ts`. Declaring charges factually is permitted
(NMC 8.1(x), 8.2(ii)); offers and discounts are not.

| Procedure | From (₹) | To (₹) | What moves the fee |
| --- | --- | --- | --- |
| Acne scar treatment | | | |
| Laser hair reduction | | | |
| Chemical peels | | | |
| PRP for hair thinning | | | |
| HIFU and RF skin tightening | | | |

## C. Equipment and who does what

For each of the 20 treatment pages: the device by make and model, and who
performs the procedure. The acne scar page currently asks patients to
confirm whether fractional CO2 laser is available, while the homepage lists
fractional laser as part of scar treatment. One of them is wrong.

## D. The six new pages

Each data file ends with its own `confirm` list:

- `lib/content/treatments/hifu-rf-skin-tightening.ts` (8 items)
- `lib/content/treatments/wart-skin-tag-removal.ts` (7 items)
- `lib/content/areas.ts` (route details for three areas)
- `lib/content/kn.ts` (a Kannada speaker reads every line, including the
  spelling of the doctor's name)

The two treatment drafts were written with an AI tool from general
dermatology sources. Under NMC clause 7.2 the doctor should rewrite and
approve them, and any AI-drafted wording that remains must be disclosed. The
`ReviewedBy` component prints that disclosure while `aiAssisted` is true.

## E. Not verifiable from outside

- Whether the site already emits JSON-LD (`CHECKS.md`, step 2).
- Response headers, redirects and status codes (`CHECKS.md`, steps 1 and 4).
- Google Business Profile: rating, review count, categories, whether an old
  JP Nagar profile exists.
- Search Console, Bing Webmaster Tools and analytics data.
