# B. One domain, open to search and AI — do this first

The clinic has two websites today:

| | medicareskin.com | medicareskin.in |
|---|---|---|
| What it is | Older WordPress site (Joly theme) | New one-page site by DC Studio |
| Linked from | Google Business Profile, Sulekha, apabuka and other listings | Google Ads (conversion tag AW-16538695288 is on it) |
| Problem | robots.txt refuses AI readers (Claude's fetcher was refused even for robots.txt on 9 Dec 2026) | No canonical tag, no robots.txt, no sitemap.xml (both return errors) |

Two sites with the same clinic and similar text split Google's trust between them and confuse patients. **Keep medicareskin.com** (it is the address on Google Maps and the directories) and move the new design onto it.

## Order of work (one afternoon once the pages are ready)

1. **Check the current robots.txt.** Open `https://medicareskin.com/robots.txt` in a browser.
   - If it says `User-agent: *` and `Disallow: /` → the whole site is hidden from Google too. In WordPress go to **Settings → Reading** and untick **"Discourage search engines from indexing this site"**. This is urgent.
   - If it lists `GPTBot`, `ClaudeBot`, `Claude-User`, `OAI-SearchBot`, `PerplexityBot` with `Disallow: /` → an SEO plugin or Cloudflare added AI blocking. Turn it off (Cloudflare: Security → Bots, check "Block AI bots" and the managed robots.txt setting).
   - Replace the file with **robots.txt** from this folder.
2. Put the new design live on `https://medicareskin.com` (pages listed in `C-New-pages-and-components/page-plan.csv`).
3. Move the booking form handler (`formController2.php`) to .com and test a real booking.
4. Change **Google Ads final URLs** to medicareskin.com.
5. Upload **htaccess-for-medicareskin.com.txt** as `.htaccess` on .com (forces `https://medicareskin.com`, no www).
6. Upload **htaccess-for-medicareskin.in.txt** as `.htaccess` on .in (sends every .in URL to the same path on .com).
7. Upload **sitemap.xml** and **llms.txt** to the .com web root.
8. Google Search Console: verify both domains → on the .in property use **Settings → Change of address** → submit `sitemap.xml` on .com.
9. Bing Webmaster Tools: import from Search Console (Bing powers Copilot and some ChatGPT results).
10. IndexNow (tells Bing within minutes when a page is added or changed): in Bing Webmaster Tools open IndexNow, create a key, upload the key file it gives you (`<key>.txt`) to the .com web root, then after publishing a page open `https://api.indexnow.org/indexnow?url=https://medicareskin.com/fees/&key=<key>` (one URL at a time), or use the free IndexNow plugin on WordPress.

## Files

| File | Where it goes |
|---|---|
| `robots.txt` | `https://medicareskin.com/robots.txt` |
| `llms.txt` | `https://medicareskin.com/llms.txt` — a plain-language summary that AI tools can read. It is a new convention, not a ranking factor; it costs nothing. Replace every `REPLACE_` value. |
| `sitemap.xml` | `https://medicareskin.com/sitemap.xml` — keep only live pages |
| `htaccess-for-medicareskin.com.txt` | rename to `.htaccess` on .com |
| `htaccess-for-medicareskin.in.txt` | rename to `.htaccess` on .in |
| `nginx-for-both-domains.conf` | only if the host uses Nginx (on Nginx older than 1.25.1, write `listen 443 ssl http2;` instead of `http2 on;`) |
| `redirect-map.csv` | list of old → new URLs; add every old WordPress URL |

## How to check it worked

- `https://medicareskin.in/anything` → one 301 → `https://medicareskin.com/anything`
- `http://www.medicareskin.com/` → one 301 → `https://medicareskin.com/`
- `https://medicareskin.com/robots.txt` shows the new file
- Search Console → URL Inspection on the homepage → "URL is on Google" and "Crawl allowed: Yes"
- Ask ChatGPT, Claude or Perplexity "dermatologist near Yelachenahalli metro" a few weeks after the change and see whether the clinic's own pages are cited
