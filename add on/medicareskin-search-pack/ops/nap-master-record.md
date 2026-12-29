# Master record: one set of clinic facts

Search engines and answer engines confirm a business by comparing what
independent sites say about it. In December 2026 five sources gave two
addresses, three fees, three sets of hours and three experience figures for
this clinic. An assistant asked "where is Medicare Skin clinic and what does
a consultation cost" has no single answer to give.

This file is the single answer. Settle the open items, then paste the block
below, character for character, into every listing in
`directory-fix-list.csv`. The website reads the same facts from
`nextjs/lib/clinic.ts`; keep the two identical.

## The block

```
Name          Medicare Skin & Cosmetic Clinic
Category      Dermatologist
Address       30/3, 2nd Main, 2nd Cross, Jyothi Layout, Yelachenahalli,
              Kanakapura Main Road, Bengaluru, Karnataka 560078
Landmark      Near the back gate of Jyothi Kendriya Vidyalaya.
              About 2 minutes' walk from Yelachenahalli Metro (Green Line)
Phone         +91 92428 55707   (also WhatsApp)
Website       https://www.medicareskin.com/
Hours         Monday to Saturday, 10:00 am to 6:00 pm. Sunday closed.   [CONFIRM]
Consultation  ₹700                                                      [CONFIRM]
Doctor        Dr. Sujay M, MBBS, DDVL, Consultant Dermatologist
Registration  Karnataka Medical Council, Reg. No. 63284
Practising    since ____                                                [CONFIRM]
Languages     English, Kannada, Hindi
Payment       UPI, card, cash
Map pin       12.8943407, 77.5712319
Google Maps   https://www.google.com/maps?cid=13339308734151430524
```

## Rules for every listing

- **The name is always written in full**, with the ampersand. Not "Medicare",
  not "Medicare Skin Clinic", not "Hospital Medicare Skin & Cosmetic Clinic"
  (SecondMedic's header). "Medicare" alone is a US health programme and a
  generic word; the full name is what makes the clinic findable.
- **The address is one string**, in the order above. Do not let a directory
  split "Jyothi Layout" from "Yelachenahalli" or drop the door number.
- **The phone number is one number**, in the format above.
- **Experience is a start year**, not a count. "Practising since 2005" stays
  true; "18+ years" is wrong by next year and already disagrees with three
  other sites.
- **Describe, do not rank.** No "best", "top", "leading", "No.1" in any
  listing description. The NMC guideline of 6 October 2026 lists these as
  prohibited claims, and it applies to listings a third party writes on the
  clinic's behalf (clause 4.4).
- **Description to paste** where a listing asks for one (edit to taste, keep
  it factual):

  > Dermatology clinic in Jyothi Layout, Yelachenahalli, two minutes' walk
  > from Yelachenahalli Metro on Kanakapura Road. Dr. Sujay M, MBBS, DDVL
  > (Karnataka Medical Council Reg. No. 63284) treats acne and acne scars,
  > pigmentation and melasma, hair fall, skin allergies and eczema, and
  > offers laser hair reduction, chemical peels and PRP. Consultations in
  > English, Kannada and Hindi. Every treatment starts with an examination
  > and a written plan and cost.

## What disagreed in December 2026

| Source | Address | Hours | Fee | Experience |
| --- | --- | --- | --- | --- |
| medicareskin.com | 30/3, 2nd Main, 2nd Cross, Jyothi Layout, Yelachenahalli | Mon to Sat, 10 am to 6 pm | ₹700 | "Qualified in 2005"; "18+ years" in guides |
| Practo | Yelachenahalli | not shown on the listing page | ₹1,000 | 24 years |
| SecondMedic | 2nd Main, 2nd Cross, Jyothi Layout | Mon to Sat, 10 am to 2 pm | ₹1,000 | 24 years |
| Drlogy | 700, 1st Floor, 24th Main Road, JP Nagar Phase 2 | Mon to Sat, 10 am to 8:30 pm | ₹350 | 17 years |
| Clinicspots | 700, 1st Floor, 24th Main Road, JP Nagar 2nd Phase | not shown | not shown | 24 years |

## Keep it true

Any change to hours, fee, phone or address is made in this order on the same
day: `nextjs/lib/clinic.ts` (and `lib/content/kn.ts` for hours), Google
Business Profile, Practo, then the rest of the list. Review the whole list
every six months; directories copy from each other and old data returns.
