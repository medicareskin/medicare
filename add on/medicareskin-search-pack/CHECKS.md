# Five-minute checks before changing anything

The audit could read rendered pages but could not make raw HTTP requests or
read `<script>` tags, so four things are unverified. Run these from any
terminal; each takes seconds.

## 1. Does every hostname land on https://www.medicareskin.com/ in one hop?

```bash
for u in http://medicareskin.com/ https://medicareskin.com/ http://www.medicareskin.com/; do
  curl -s -o /dev/null -w "%{http_code}  %{url_effective}  ->  %{redirect_url}\n" "$u"
done
```

Expect `301` or `308` straight to `https://www.medicareskin.com/`. Two hops,
or a `302`, should be fixed in the Vercel domain settings.

## 2. Is there JSON-LD already?

```bash
curl -s https://www.medicareskin.com/ | grep -o 'application/ld+json' | wc -l
```

- `0`: add `<JsonLd data={siteGraph()} />` as in
  `nextjs/snippets/root-layout.example.tsx`.
- `1` or more: print what is there, then merge field by field.

```bash
curl -s https://www.medicareskin.com/ \
  | node -e "let h='';process.stdin.on('data',d=>h+=d).on('end',()=>{for(const m of h.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g))console.log(JSON.stringify(JSON.parse(m[1]),null,2))})"
```

Whatever is there must not contain `AggregateRating` or `Review`.

Then test one page of each type in Google's Rich Results Test:
https://search.google.com/test/rich-results

## 3. Which images lack alt text?

```bash
curl -s https://www.medicareskin.com/ | grep -o '<img[^>]*>' | grep -v 'alt="[^"]' | head -20
```

Icons may keep `alt=""`. The hero and treatment photographs need a short
description of what they show.

## 4. Which security headers are already sent?

```bash
curl -sI https://www.medicareskin.com/ \
  | grep -iE 'strict-transport|content-security|x-frame|x-content-type|referrer-policy|permissions-policy|cross-origin'
```

Add only the missing ones from `nextjs/snippets/next.config.additions.ts`.

## 5. Everything else, in one run

```bash
node nextjs/scripts/seo-audit.mjs
```

This fetches all 63 sitemap URLs and reports status codes, titles,
descriptions, canonicals, headings, JSON-LD, alt text, restricted wording
and orphan pages. Expect warnings for the items the audit found:

- titles ending in the bare word "Medicare"
- a sitemap where 63 URLs share two dates
- guides, area pages and About with no inbound links

Keep the first report. Run it again after each step in the README and watch
the list shrink.

## 6. After deploying

```bash
curl -s https://www.medicareskin.com/sitemap.xml | grep -c '<loc>'      # still 63 until a new page is switched on
curl -s https://www.medicareskin.com/ | grep -o '<title>[^<]*</title>'  # ends "| Medicare Skin Clinic"
```

Then resubmit the sitemap in Google Search Console and Bing Webmaster Tools.
