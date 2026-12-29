# Railway

Nothing in this pack needs Railway. The website changes deploy with the
Next.js app on Vercel, and the weekly health check runs free on GitHub
Actions (`nextjs/.github/workflows/seo-checks.yml`).

If part of the site already runs on Railway (a booking API, for example) and
you would rather run the weekly check there, do it from the dashboard:

1. **New service** from the same GitHub repository.
2. **Settings > Deploy > Custom Start Command:**
   `node scripts/seo-audit.mjs --warn-only`
3. **Settings > Cron Schedule:** `30 3 * * 1` (Mondays 03:30 UTC, 09:00 IST).
4. **Variables:** `SITE_URL=https://www.medicareskin.com`
5. The script exits when it finishes, which is what a Railway cron service
   needs. Read the result in the service's deploy logs.

No `railway.json` is included on purpose. Railway's documentation marks
config-as-code files as deprecated and says new services cannot opt in, so
a config file shipped here would be dead on arrival. Set the schedule in the
dashboard as above, or in `.railway/railway.ts` if the project already uses
Railway's infrastructure-as-code.

If the booking form posts to a Railway service, two checks belong there
rather than here:

- The API should answer only to `https://www.medicareskin.com` (CORS), and
  `/api/` stays disallowed in robots.txt, as it is today.
- The name, phone number and health concern it receives are personal data
  under the Digital Personal Data Protection Act, 2023. Keep them out of
  logs and analytics, and set a retention period.
