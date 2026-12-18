# G. Brand standard, in code

The clinic's brand standard ("Medicare Skin & Cosmetic Clinic" design system, Dec 2026) is applied across this kit. Its idea: **quiet luxury, medical precision.** Keep the lotus logo and its two colours exactly; surround them with ivory, a refined serif, a light geometric sans, thin champagne lines and generous white space.

Brand standard (read-only link): https://claude.ai/artifact/8u7i9Uv76aqknyjXkLXxgo

## Files

| File | Use |
|---|---|
| `brand-tokens.json` | The standard's own token file (colours, type styles, spacing, radii, layout). Source of truth. |
| `brand-tokens.css` | The same tokens as CSS variables, plus the optional dark theme. Use them in any new page, email or tool. |
| `logo-and-icons/` | Interim logo and icon files, made from the clinic's JPEG master (see "Logo"). |
| `wordpress-interim/` | A brand layer for today's WordPress site on medicareskin.com, until the new pages replace it. See its README. |

The new pages in `C-New-pages-and-components/` already use all of this.

## Colour (60 / 25 / 10 / 5)

| Token | Hex | Use |
|---|---|---|
| `midnight-indigo` | #1C0345 | Logo colour. Headings, booking band, footer (25%) |
| `orchid-plum` | #8D096E | Logo colour. Buttons, links, one accent word per headline (10%) |
| `champagne-gold` | #B8976A | Hairlines, thin icons, numerals only (5%) |
| `champagne-ink` | #8A6A3F | Small gold text on ivory (eyebrows, prices) |
| `ivory` | #FAF6F1 | Page background (60% with porcelain) |
| `porcelain` | #FFFFFF | Cards, forms, booking panel |
| `cashmere-sand` | #EFE7DD | Alternate sections |
| `orchid-mist` | #F3E6EE | Soft tint panels (the reviews link) |
| `ink` / `taupe` | #2B2230 / #6B5E6E | Body / secondary text |
| `hairline` | #E2D8CC | 1px rules and card borders |
| `success` / `error` | #2F6B4F / #A3242B | "Open now", booking confirmed / form errors only |

Two helper values were added for accessibility and are used only where needed: `champagne-ink-deep` #7F623A (small gold text on sand and mist, where champagne-ink falls under 4.5:1) and `on-brand-muted` #D3CAD8 (secondary text on indigo).

Never: plum-to-indigo gradients, neon pinks, pure black.

## Type

| Style | Font | Size / line | Weight | Used for |
|---|---|---|---|---|
| display-xl | Cormorant Garamond | 72 / 76 (44 on phones) | 300 | Homepage headline |
| display-l | Cormorant Garamond | 52 / 58 (36 on phones) | 300 | Page headlines |
| heading-1 | Cormorant Garamond | 40 / 46 (32 on phones) | 400 | Section titles |
| heading-2 | Cormorant Garamond | 30 / 36 (26 on phones) | 500 | Treatment names, card titles |
| eyebrow | Jost | 12 / 16, 3px tracking, capitals | 500 | Labels above titles |
| body-l / body | Jost | 18 / 30, 16 / 26 | 300 | Intros / text |
| caption | Jost | 13 / 20 | 400 | Notes, hints |
| button | Jost | 13 / 16, 2px tracking, capitals | 500 | Buttons |

Fonts are self-hosted (`C-New-pages-and-components/fonts/`), not loaded from Google, so pages are faster and no visitor data goes to a third party. The optional licensed upgrade in the standard (Canela or Saol Display; Neue Haas Grotesk or Suisse Int'l) only needs the two `--serif` / `--sans` lines changed.

## Logo

- Use the lotus + wordmark as supplied. Never redraw, recolour, stretch, add shadows or place it on busy photos.
- Minimum 140 px wide on screen (30 mm in print); lotus alone 24 px. Clear space: the height of the "M" on every side.
- **Interim files** in `logo-and-icons/` were made from the JPEG master by removing the white box and snapping pixels to the two logo colours. Nothing was redrawn. They are good enough to launch with; replace them with the designer's vector set when it arrives:
  - full colour on ivory, one-colour indigo, reversed ivory on indigo, lotus-only icon (SVG + PNG each).
- `icon-512.png` (lotus on an ivory square) also suits the Google Business Profile logo, the WhatsApp Business profile picture and the Instagram avatar.

## Photography brief (for the shoot)

Soft natural daylight; ivory, stone and wood interiors with a touch of plum (flowers, cushions); calm close-ups of hands at work, instruments and textures. No stock "spa stones", no heavy retouching.

Because of the NMC guidelines (6 Oct 2026):
- **No before/after photos** on the website or in ads, even with consent.
- **No doctor's photograph used for self-advertisement**, so the homepage hero and ads use the clinic, not Dr. Sujay. A plain identification portrait on her profile page is her decision.
- Shot list: entrance and signage (helps patients find the clinic), reception, consultation room, treatment room, equipment details, the metro walk (2 to 3 photos for `/contact/`).

## Voice

Calm, precise, reassuring: the doctor speaking, not a salesperson. Say "consultation", "treatment plan", "results that look like you". Avoid "cheap", "guaranteed", "miracle", "best", "No. 1", and exclamation marks. Headline used: *"Doctor-led dermatology. Naturally refined results."* The standard's example started with "Expert"; "Doctor-led" says the same thing as a fact.

## Where the website departs from the standard

See the table in `C-New-pages-and-components/README.md`. In short: before/after and testimonial sections are replaced by "Your treatment plan" and a link to Google reviews; the hero shows the clinic, not the doctor; small gold text on sand and mist uses a deeper shade for contrast.

## Beyond the website (from the standard's checklist)

- **Google Business Profile:** logo `icon-512.png`; cover photo of the clinic entrance or reception; posts alternate ivory text cards (Cormorant headline, Jost line) with clinic photography.
- **Instagram:** the same alternating grid; captions in the voice above; no before/after posts.
- **WhatsApp Business:** profile picture `icon-512.png`; the greeting and away messages in the same calm voice.
- **Print and signage:** ivory 400 gsm cards with indigo print and gold-foil lotus; indigo board with ivory lettering and a backlit lotus; indigo tunics with plum piping.
