# E1. Name, address, phone and hours: one master version

Google ranks clinics in the map results partly by how consistently the same details appear across the web. Today the clinic appears with **three different addresses** and **five different sets of hours**.

## What was found (9 Dec 2026)

| Source | Address shown | Hours shown |
|---|---|---|
| Google Business Profile (4.8 ★, 1,085 reviews) | Medicare Skin & Cosmetic Clinic, Metro Station Back Gate Of, **Jyothy** Kendriya Vidyalaya, near Yelachenahalli, **Munikrishna Layout**, Yelachenahalli, Konanakunte, Bengaluru 560078 | Mon-Sat **10 am-6 pm**, Sun closed |
| medicareskin.in | **Jyothi** Kendriya Vidyalaya Back gate, 2nd Main, 2nd Cross **Jyothi Layout**, Near Yelachenahalli Metro Station, Kanakapura Main Rd, Bangalore 560078 | Mon-Sat **10 am-7:30 pm**, Sun "by prior appointment"; form offers a "Sunday Slot" |
| Doctor photo on medicareskin.in, medicareskin.com About page | — | Mon-Sat **10 am-7 pm** |
| Practo | 2nd main, 2nd cross Jyothi Layout, near Kendriya Vidyalaya back gate (but the page address says "jp-nagar-1-phase-1") | — |
| Lybrate, Sulekha | **No. 17/7, 1st Floor, 9th Cross, JP Nagar 1st Phase, near IG Circle** | Lybrate: **11 am-5 pm** on some days |
| Drlogy | **700, 1st Floor, 24th Main Road, JP Nagar Phase 2** | Mon-Sat **10 am-8:30 pm** |

Also inconsistent: email (Gmail on .in vs info@medicareskin.com on Sulekha), years of experience (17 / 18+ / 20), the map pin in the website's schema (307 m from the Google pin).

If Dr. Sujay still consults at JP Nagar on some days, list that as a **separate location** with its own hours. If not, those listings show an old address and must be corrected or closed.

## The master version (fill in once, then copy-paste everywhere)

```
Name:      Medicare Skin & Cosmetic Clinic
Address:   ____ (door/building no.), 2nd Main, 2nd Cross, Jyothi Layout,
           Yelachenahalli, Kanakapura Main Road, Bengaluru, Karnataka 560078
Landmark:  Back gate of Jyothi Kendriya Vidyalaya, 2 minutes' walk from
           Yelachenahalli Metro (Green Line)
Phone:     +91 92428 55707   (also WhatsApp)
Email:     info@medicareskin.com
Website:   https://medicareskin.com/
Hours:     Monday-Saturday ____ to ____ ; Sunday ____
Category:  Dermatologist
Doctor:    Dr. Sujay M, MBBS, DDVL - KMC Reg. No. ____ - in practice since 2005
Map pin:   12.8943407, 77.5712319   (Google Business Profile)
```

Spelling to use everywhere: **Jyothi** (not Jyothy), **Bengaluru** (Bangalore is fine in text, but pick one for listings), **Kanakapura Main Road**.

## Where to update (same day, in this order)
1. **Google Business Profile** (business.google.com) — address line and hours. Changing the address can trigger re-verification; only change what is actually wrong. Add special hours for holidays.
2. **Website**: `clinic-config.js`, footer, contact page, schema, llms.txt.
3. **Practo**, **Lybrate**, **Justdial**, **Sulekha**, **Drlogy**, **Docindia**, **Apollo 24/7** (if listed), **Bing Places**, **Apple Business Connect** (Apple Maps on iPhones).
4. **Instagram** bio and contact button, **WhatsApp Business** profile (address, hours, website).
5. Printed material: visiting cards, prescription pad, signboard (if hours are printed).

Re-check all of them every 6 months; directories sometimes revert edits.
