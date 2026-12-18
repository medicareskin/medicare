# Interim brand layer for today's WordPress site (medicareskin.com)

Use this only until the new pages (folder C) replace the current theme. It changes **typefaces, colours, links, buttons, form fields and keyboard focus**. It does not move or hide anything, and it switches off by deleting one file.

The live site turns away automated readers, so this layer could not be tried on it. **Install it on a staging copy first** and check the pages listed at the end.

## Install (about 20 minutes)

1. **Files**
   - Upload `medicare-brand.php` to `wp-content/mu-plugins/` (create the folder if it is missing). Files there load automatically and survive theme updates.
   - Upload `brand-layer.css` and the `fonts/` folder to `wp-content/uploads/medicare-brand/`.
2. **Logo and icon:** Appearance > Customize > Site Identity (or the theme's logo setting): logo `../logo-and-icons/logo-medicare-skin-colour.png`, site icon `../logo-and-icons/icon-512.png`. Remove any old favicon set in the theme's options.
3. **Theme colours:** in the theme's colour settings, set these so pages built with the theme's own blocks match too:

   | Theme setting (names vary) | Brand token | Hex |
   |---|---|---|
   | Page / body background | ivory | #FAF6F1 |
   | Alternate / light section background | cashmere-sand | #EFE7DD |
   | Text | ink | #2B2230 |
   | Headings / dark text | midnight-indigo | #1C0345 |
   | Accent, links, buttons | orchid-plum | #8D096E |
   | Accent hover | midnight-indigo | #1C0345 |
   | Borders | hairline | #E2D8CC |
   | Dark sections, footer background | midnight-indigo | #1C0345 |
   | Text on dark sections | on-brand | #FAF6F1 |

4. **Theme fonts:** if the theme loads its own Google Fonts, set them to the same families (Cormorant Garamond for headings, Jost for text) or turn the theme's Google Fonts off, so the page doesn't download two sets.
5. **Clear caches** (plugin cache, Cloudflare) and open the site on a phone.

## Check after installing
- Home, one treatment page, contact page and the booking form: headings in Cormorant, text in Jost, buttons plum with ivory capitals.
- Form fields show 16 px text (no zoom when you tap a field on an iPhone).
- Tab through a page with the keyboard: every link and button shows a plum outline.
- Nothing has moved. If a menu icon or slider arrow turns plum or loses its shape, remove that selector from section 3 of `brand-layer.css`.

## Switch off
Delete `wp-content/mu-plugins/medicare-brand.php`.
