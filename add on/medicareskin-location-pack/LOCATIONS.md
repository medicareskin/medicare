# Location pages: what was built, and why not a page per locality

Built on 29 December 2026 from the list of 385 Bengaluru locality and ward
names supplied (315 after removing repeats and spelling variants).

## The decision

The request was a URL for every locality, for every top service. That would
be about 315 localities times 10 services: more than 3,000 pages, for a
clinic with one address in Yelachenahalli. **This pack does not build them,
because they would lower the site's visibility, not raise it.**

- Google's spam policies name the pattern. Doorway abuse includes "pages
  targeted at specific regions or cities that funnel users to one page". The
  same policies treat text that merely lists the places a page wants to rank
  for as keyword stuffing, and bulk pages made mainly to rank as scaled
  content abuse. A penalty applies to the whole site,
  including the pages that perform well today.
- They would be untrue. "Laser hair removal in Whitefield" on this site
  tells a patient there is a clinic in Whitefield. There is not. The NMC
  guideline of 6 October 2026 bars misleading claims and attempts to
  manipulate rankings.
- They would not rank anyway. A "near me" or "in Whitefield" search is
  answered from Google Business Profiles close to the searcher. A page
  cannot move the clinic 30 km.
- AI assistants quote specific, checkable facts. Three thousand pages that
  differ by one word contain none.

What works is fewer pages that are each true and useful, and a clear answer
for everyone else in the city: how to get here.

## What was built instead: 18 location URLs

| Tier | URLs | What the page says |
| --- | --- | --- |
| Neighbourhood pages, live today | `/locations/yelachenahalli/` `/locations/kanakapura-road/` `/locations/jp-nagar/` `/locations/banashankari/` `/locations/jayanagar/` | Already on the site |
| Neighbourhood pages from the first pack | `/locations/konanakunte/` `/locations/uttarahalli/` `/locations/kumaraswamy-layout/` | No branch here; how to reach the one clinic |
| New neighbourhood pages | `/locations/padmanabhanagar/` `/locations/vasanthapura/` `/locations/talaghattapura/` `/locations/anjanapura/` `/locations/bannerghatta-road/` | The same, for the rest of the real catchment |
| New metro-catchment pages | `/locations/basavanagudi/` `/locations/btm-layout/` | A direct or one-change metro ride. Publish only if patients do come from there |
| Route pages for the rest of the city | `/locations/by-metro/` `/locations/by-road/` | Which line, where to change, which road. Serves 260 of the 315 localities truthfully |
| Hub | `/locations/` | Links to all of the above. States that there is one clinic |

Every new page is switched off. Deploying changes nothing until a page is
confirmed and switched on.

`locality-coverage.csv` lists all 315 localities with the page that serves
each one, so nothing on the list is left without a destination:

- 10 are next door (about 3 km or less) and 43 are nearby. These 53 are
  served by the 15 neighbourhood pages. Where a locality has no page of its
  own, the note says which page should name it in its text.
- 262 are across town or on the far side of the city. 260 of them are served
  by the two route pages, and two that lie further out along Kanakapura Road
  by the Kanakapura Road page.

The ring a locality is placed in is an estimate from general knowledge of
the city, not a measured distance. Check any that look wrong in Google Maps.

## URL rules used

- Pattern: `/locations/<area>/`, the pattern the five live pages already use.
- Lower case, hyphens, trailing slash. One area name per URL.
- No service names, no "best", no "in-bangalore" in the path.
- Titles say "near" only for areas that are near. The two metro-catchment
  pages say "by metro from", which is what is true.
- Every area page opens by saying there is one clinic and no branch there.

## How each service gets local relevance without its own location pages

| A search like | Is answered by |
| --- | --- |
| "laser hair removal JP Nagar" | The laser hair reduction page, which says where the clinic is, and the JP Nagar page, which lists the treatments |
| "dermatologist near Konanakunte" | `/locations/konanakunte/` |
| "skin clinic near Yelachenahalli metro" | `/locations/yelachenahalli/` and `/locations/by-metro/` |
| "how to reach Medicare Skin Clinic from Whitefield" | `/locations/by-metro/` |
| "dermatologist near me" | The Google Business Profile, not a web page |

Two components make the links:

- `components/NearbyAreas.tsx`: add `<NearbyAreas />` to the treatment page
  template and the guide template. It says where the clinic is and links to
  every live area and route page.
- Each area page already lists the top treatments with links.

## For the developer

New files:

```
lib/content/routes.ts
components/templates/RoutePageTemplate.tsx
components/NearbyAreas.tsx
app/locations/page.tsx                         the hub
app/locations/by-metro/page.tsx
app/locations/by-road/page.tsx
app/locations/<7 new areas>/page.tsx
```

Changed files:

| File | What changed |
| --- | --- |
| `lib/content/areas.ts` | Seven areas appended |
| `lib/content/registry.ts` | Ten rows added, all `live: false` |
| `components/templates/GuidePageTemplate.tsx` | `DataTable` is now exported, for the route pages |

If the site already has a page at `/locations/`, keep it and copy the two
lists from `app/locations/page.tsx` into it.

### Switching a location page on

1. In `lib/content/areas.ts` or `lib/content/routes.ts`, fill in what the
   page's `confirm` list asks for, then empty the list.
2. In `lib/content/registry.ts`, remove `live: false` from that row and set
   `lastModified` to today.
3. Deploy. The page appears, joins the sitemap and the footer, and the hub
   and `NearbyAreas` start linking to it.

### Suggested order

1. `/locations/by-metro/` and the hub. The metro facts are the easiest to
   confirm, and this one page serves most of the city.
2. Konanakunte, Kumaraswamy Layout, Uttarahalli (first pack).
3. Padmanabhanagar, Vasanthapura, Talaghattapura, Anjanapura.
4. `/locations/by-road/`, once someone who drives the routes has checked them.
5. Bannerghatta Road, Basavanagudi, BTM Layout, only if the appointment book
   shows patients from those areas.

## What the clinic must confirm

Stop counts on the metro pages were worked out from the published line
maps. Every road route was written from general knowledge of the city. None
of it was checked on the ground. Each page's `confirm` list says exactly
what to check: the station exit, the turn into Jyothi Layout, parking, and
travel times. The Pink Line along Bannerghatta Road was reported due to open
in November 2026; if it is running, two pages gain a metro route.

## What moves "near me" results more than any page

- The Google Business Profile: correct category, the full list of services,
  hours, photos of the entrance and the route from the metro. See
  `ops/google-business-profile-checklist.md` in the first pack.
- The same name, address and phone number on every directory. The audit
  found two addresses, three fees and three sets of hours in circulation.
  See `ops/directory-fix-list.csv` in the first pack.

## How this was tested

In the same clean Next.js 16.5.3 test project as the guides:

- `tsc --noEmit` passes and `next build` completes.
- As shipped: all ten new location routes answer 404, the sitemap still
  lists 75 URLs, and the guides are unchanged (12 live, 7 switched off).
- Switched on in a test copy only: all ten returned 200 and the sitemap rose
  to 85. Every title is 65 characters or fewer, every description 146 to 156,
  each page has one H1, every area and route page states there is one
  clinic, every JSON-LD block parses and every reference resolves. The hub
  linked to all 14 live location pages. The test copy was then restored.

Not tested: against the real repository, or any journey on the ground.
