# Measurement: search, Bing and AI referrals

Four things to set up once. Without them nobody can say whether any change
in this pack worked.

## 1. Google Search Console

1. Add `https://www.medicareskin.com/` as a URL-prefix property, or the
   whole domain as a Domain property (DNS record at the registrar).
2. Submit `https://www.medicareskin.com/sitemap.xml`.
3. In **Pages**, check that the 63 URLs are indexed and read the reasons
   for any that are not.
4. In **Performance**, filter queries containing `yelachenahalli`,
   `kanakapura`, `konanakunte`, `jp nagar`, `banashankari`. These are the
   positions that matter, not "best dermatologist in Bangalore".
5. Clicks and impressions from AI Overviews and AI Mode are counted inside
   the Performance totals. Google's guide for generative AI features points
   to Search Console's reports for these; use whichever AI-specific view the
   property shows.

Record once a month: indexed pages, clicks, impressions, average position
for the five locality filters above.

## 2. Bing Webmaster Tools and IndexNow

Microsoft Copilot and other assistants that draw on Bing's index can only
cite pages Bing has crawled.

1. Sign in at https://www.bing.com/webmasters and choose **Import from
   Google Search Console**. It copies the property and the sitemap.
2. Run `node scripts/indexnow-setup.mjs` in the repository, commit the key
   file, deploy, and add the `INDEXNOW_KEY` secret in GitHub.
3. After the next production deploy, open **IndexNow** in Bing Webmaster
   Tools and confirm the submitted URLs appear.
4. Claim the clinic on https://www.bingplaces.com/ with the master record.

## 3. An "AI assistants" channel in Google Analytics 4

Visits that arrive from a link inside ChatGPT, Perplexity, Gemini, Copilot
or Claude carry that site as the referrer. By default GA4 files them under
Referral, mixed with everything else.

1. GA4 > **Admin** > **Data display** > **Channel groups**.
2. Copy the default channel group; name the copy `With AI assistants`.
3. **Add new channel**, name it `AI assistants`.
4. Condition: **Session source** matches regex

   ```
   chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|meta\.ai|you\.com|phind\.com|deepseek\.com
   ```

5. Drag the new channel above **Referral**, then save.
6. In **Reports > Acquisition > Traffic acquisition**, switch the primary
   dimension to the new channel group.

Limits to know:

- Clicks from Google's AI Overviews and AI Mode arrive as ordinary Google
  organic traffic. GA4 cannot separate them; Search Console is the source.
- Many assistant apps send no referrer, so this channel undercounts.
- Analytics on this site loads only after consent, so all GA4 numbers
  undercount. Compare trends, not absolutes.

The key events to watch per channel are the ones the site already records:
taps on call, WhatsApp and the booking form.

## 4. The monthly answer test

`ai-answer-test-prompts.csv` holds 20 fixed questions. On the first working
day of each month, ask each one in ChatGPT, Gemini, Perplexity and Copilot
from a signed-out browser in Bengaluru, and fill in the row: was the clinic
named, and were its facts correct? Note which sources each answer cited.

Three things to read from it:

- **Wrong facts** (the JP Nagar address, the wrong fee). Trace the cited
  source and correct that listing. This is the fastest win available.
- **Named but not cited.** The engine knows the clinic from a directory.
  The website needs the specific fact that directory lacks.
- **Not named.** For locality questions, check the Google Business Profile
  and Practo first; that is where those answers are drawn from.

Answers vary from run to run. One month proves nothing; three months show a
direction.

## Targets for 90 days

Set these from the first month's baseline, not from a guess.

| Measure | Source | Baseline | 90-day target |
| --- | --- | --- | --- |
| Listings matching the master record | `directory-fix-list.csv` | 5 known wrong, 8 not yet checked | 13 of 13 |
| Sitemap URLs with an inbound link | `seo-audit.mjs` | about 36 of 63 | 63 of 63 |
| Treatment pages with device, sessions and fee | manual count | 0 of 20 | 10 of 20 |
| Answer-test rows with correct facts | the CSV | month 1 result | every brand question (rows 5 to 10) correct |
| Clicks on locality queries | Search Console | month 1 result | rising three months running |
| Calls, WhatsApp taps and booking requests from organic search | GA4 | month 1 result | rising three months running |
