# For the clinic

## Where things stand

| Guides | Status | What happens on deploy |
| --- | --- | --- |
| 1 to 12 | Approved, switched on | They are published |
| 13 to 19 | Drafts, switched off | Nothing. Their addresses answer "not found" until approved |

## Approval record for guides 1 to 12

On 29 December 2026 the person who commissioned this pack confirmed in
writing that Dr. Sujay M had read and approved all twelve guides, and
authorised publication.

On that basis each of the twelve pages states: "Medically reviewed by
Dr. Sujay M, MBBS, DDVL, Consultant Dermatologist. Karnataka Medical Council
Reg. No. 63284. Last reviewed 29 December 2026. Drafted with AI assistance,
then reviewed and approved by the doctor."

They were approved as drafted: no corrections were given, the clinic
questions at the end of each draft were not answered, and no note from the
doctor was supplied. Those questions are kept in `OPEN-QUESTIONS.md`.

That line is a public statement in the doctor's name, under her council
number. If there is any guide she has not in fact read, switch it off until
she has. It takes one command and one deploy:

```
node scripts/approve-guides.mjs --off <guide name>
```

## Guides 13 to 19: written, not yet reviewed

These seven were written on 29 December 2026 after the approval above:

| No. | Guide | Read with extra care because |
| --- | --- | --- |
| 13 | Botox for wrinkles | A prescription medicine. Lists who should not have it |
| 14 | Dermal fillers | Describes the risk of a blocked blood vessel and loss of vision |
| 15 | Skin boosters, Profhilo and polynucleotides | Says the evidence is limited. Check each product is approved in India |
| 16 | Glutathione for skin lightening | **Says drips are not proven or approved, and lists reported harms.** If the clinic offers glutathione, the doctor decides what this page says |
| 17 | Laser tattoo removal | Depends on which wavelengths the clinic laser has |
| 18 | Carbon laser peel | Says the evidence is small studies and the effect is temporary |
| 19 | IPL photofacial on Indian skin | Advises that a laser is often the safer choice on brown skin |

They do not carry the doctor's review line, because she could not have read
them: they were written after the request to mark them approved. A review
line added in advance would be untrue the day it was published.

The reading copies are in `reading-copies/00-drafts-awaiting-review.md`.
When Dr. Sujay M has read them, the developer runs:

```
node scripts/approve-guides.mjs --date=<the day she read them> --drafts
```

or names individual guides instead of `--drafts`. That records the date, puts
her review line on the page and publishes it.

The website does not list any of these seven treatments. The first clinic
question on each draft asks whether the clinic offers it. A page about a
treatment the clinic does not offer can still be useful to patients, but
the doctor should make that choice.

## What from the brief was not used, and why

| In the brief | What the guides do instead | Reason |
| --- | --- | --- |
| "MD skin specialist", "board-certified" | "Dr. Sujay M, MBBS, DDVL, Consultant Dermatologist" | The site gives MBBS and DDVL. A qualification must be stated exactly |
| "Dermatologist & Cosmetologist" | "Consultant Dermatologist" | That is the title on the site |
| "US-FDA approved lasers" as a claim about the clinic | Guides 1 and 12 explain what FDA clearance means | The site names no machine. Give the make and model and the claim can be stated precisely |
| "Best", "top", "No.1", "trusted" in titles | Plain descriptive titles | The NMC guideline of 6 October 2026 bars these claims |
| Google rating badge, review counts, monthly review targets | Left out | The guideline bars doctors from requesting or sharing patient reviews for promotion |
| KPME registration badge | Left out | No KPME number was found on the site. Send it and it can be shown as a fact |
| Pages for a clinic "in Jayanagar" or "in HSR Layout" | Existing area pages say how to reach the one clinic | There is one address. A page implying another is untrue |
| Market price ranges | "Fee given after examination" until the clinic gives its fees | They are not this clinic's fees and could not be verified |
| Named comparison with other clinics and chains | Guide 12 gives neutral questions for any clinic | Comparing providers by name invites a complaint |
| "Wait 6 months after isotretinoin before any procedure" | Guides 2 and 11 give the 2017 Indian and American consensus | Expert groups found no good evidence for a blanket six-month wait |
| "80 to 95% permanent hair reduction" | "Long-term reduction, not permanent removal" | An Indian journal review states complete permanent removal is not yet possible |
| Before-and-after photographs | Left out | The guideline bars them for promotion |
| Glutathione as a skin-brightening service | Guide 16 sets out the evidence and the reported harms | Dermatology reviews found no good evidence that drips work, and reports of serious harm |

## Still not written

No guide was written for thread lifts, fat-dissolving injections, hair
transplant or PRP for the face. The website does not list them and they
were not in the second request. Say if the clinic offers any of them.

## The facts that would help most

1. The make and model of each laser and energy device.
2. A fee, or a from-to range, per session for the five procedures on the
   homepage.
3. Which of the seven treatments in guides 13 to 19 the clinic offers.
4. Who operates each device and who injects, and whether the doctor is on
   site.
5. The doctor's two or three sentences for each guide.
