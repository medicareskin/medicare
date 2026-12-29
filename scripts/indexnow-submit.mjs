#!/usr/bin/env node
/**
 * Submit changed URLs to IndexNow (Bing and the engines that share its feed).
 *
 *   node scripts/indexnow-submit.mjs              # every URL in the sitemap
 *   node scripts/indexnow-submit.mjs --since=2027-01-05
 *   node scripts/indexnow-submit.mjs --dry-run    # print, send nothing
 *
 * --since sends only URLs whose sitemap lastmod is on or after that date,
 * which is why accurate per-page lastmod matters (app/sitemap.ts).
 *
 * Environment:
 *   SITE_URL           default https://www.medicareskin.com
 *   INDEXNOW_KEY       default: the key file in public/
 *   INDEXNOW_ENDPOINT  default https://api.indexnow.org/indexnow
 *
 * Needs Node 18 or later. No dependencies.
 */

import { readdirSync } from 'node:fs';

const SITE_URL = (process.env.SITE_URL ?? 'https://www.medicareskin.com').replace(/\/$/, '');
const ENDPOINT = process.env.INDEXNOW_ENDPOINT ?? 'https://api.indexnow.org/indexnow';
// The key is public by design (IndexNow requires public/<key>.txt), so the committed file is the source.
const KEY = process.env.INDEXNOW_KEY || (readdirSync('public').find((n) => /^[a-f0-9]{32}\.txt$/.test(n)) ?? '').replace('.txt', '');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const sinceArg = args.find((a) => a.startsWith('--since='));
const since = sinceArg ? sinceArg.split('=')[1] : null;

if (since && !/^\d{4}-\d{2}-\d{2}$/.test(since)) {
  console.error('--since must look like 2027-01-05');
  process.exit(2);
}
if (!dryRun && !/^[A-Za-z0-9-]{8,128}$/.test(KEY)) {
  console.error('INDEXNOW_KEY is missing or malformed. Run scripts/indexnow-setup.mjs first.');
  process.exit(2);
}

const res = await fetch(`${SITE_URL}/sitemap.xml`, { headers: { 'user-agent': 'medicareskin-indexnow/1.0' } });
if (!res.ok) {
  console.error(`Could not read ${SITE_URL}/sitemap.xml (HTTP ${res.status}).`);
  process.exit(1);
}
const xml = await res.text();

const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
  const loc = m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1] ?? '';
  const lastmod = m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '';
  return { loc, lastmod: lastmod.slice(0, 10) };
});

const host = new URL(SITE_URL).host;
const urlList = entries
  .filter((e) => e.loc.startsWith(SITE_URL))
  .filter((e) => !since || (e.lastmod && e.lastmod >= since))
  .map((e) => e.loc);

console.log(`${entries.length} URLs in the sitemap; ${urlList.length} to submit${since ? ` (changed since ${since})` : ''}.`);
if (urlList.length === 0) process.exit(0);

if (dryRun) {
  urlList.forEach((u) => console.log(`  ${u}`));
  console.log('Dry run: nothing sent.');
  process.exit(0);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
});

// 200 and 202 both mean accepted. 403 means the key file was not found or
// does not match; 422 means a URL does not belong to the host.
if (response.status === 200 || response.status === 202) {
  console.log(`Submitted ${urlList.length} URLs (HTTP ${response.status}).`);
} else {
  console.error(`IndexNow answered HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  process.exit(1);
}
