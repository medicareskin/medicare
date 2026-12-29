#!/usr/bin/env node
/**
 * Site health check for search and answer engines. No dependencies.
 *
 *   node scripts/seo-audit.mjs                       # audits production
 *   SITE_URL=http://localhost:3000 node scripts/seo-audit.mjs
 *   node scripts/seo-audit.mjs --warn-only           # never fail the job
 *
 * It reads robots.txt and sitemap.xml, fetches every URL in the sitemap and
 * checks the things the December 2026 audit found or could not verify:
 *
 *   robots     search and AI crawlers are not blocked; a Sitemap line exists
 *   sitemap    lastmod is per page, not one build stamp
 *   status     every sitemap URL answers 200 with no redirect
 *   title      present, ends with the full brand, not the bare word "Medicare"
 *   meta       description present and a sensible length
 *   canonical  exactly one, pointing at the page itself
 *   index      no noindex on a page that is in the sitemap
 *   headings   exactly one H1
 *   json-ld    parses; clinic node on the homepage; no rating markup
 *   images     no <img> without an alt attribute
 *   claims     no "best / No.1 / guaranteed" wording in titles and headings
 *   links      every sitemap URL is linked from at least one other page
 *
 * Writes seo-audit-report.md next to where it is run and exits 1 if any
 * check marked ERROR fails. Needs Node 18 or later.
 */

import { writeFileSync } from 'node:fs';

const SITE_URL = (process.env.SITE_URL ?? 'https://www.medicareskin.com').replace(/\/$/, '');
const MAX_PAGES = Number(process.env.MAX_PAGES ?? 300);
const CONCURRENCY = Number(process.env.CONCURRENCY ?? 4);
const WARN_ONLY = process.argv.includes('--warn-only');
const UA = 'medicareskin-seo-audit/1.0 (+site owner check)';

const BRAND_REQUIRED = /Medicare Skin/i;
const TITLE_MAX = 65;
const DESC_MIN = 70;
const DESC_MAX = 160;

/** Crawlers that must be able to read the site. */
const BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot',
];

/** NMC guideline of 6 Oct 2026, clauses 8.1(iii) and 8.1(ix). */
const RESTRICTED =
  /\b(best|no\.?\s?1|number one|top[- ]rated|leading (clinic|doctor|dermatologist)|guaranteed?|100\s?%|miracle|permanent cure|superior)\b/i;

const findings = []; // { level: 'ERROR'|'WARN'|'INFO', url, check, message }
const add = (level, url, check, message) => findings.push({ level, url, check, message });

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');

const stripTags = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    out[m[1].toLowerCase()] = decode(m[3] ?? m[4] ?? m[5] ?? '');
  }
  return out;
}

async function get(url) {
  try {
    const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA } });
    const body = res.status === 200 ? await res.text() : '';
    return { status: res.status, body, location: res.headers.get('location') };
  } catch (err) {
    return { status: 0, body: '', location: null, error: String(err?.cause?.code ?? err?.message ?? err) };
  }
}

function collectTypes(node, bag) {
  if (Array.isArray(node)) return node.forEach((n) => collectTypes(n, bag));
  if (!node || typeof node !== 'object') return;
  const t = node['@type'];
  if (typeof t === 'string') bag.add(t);
  if (Array.isArray(t)) t.forEach((x) => bag.add(x));
  Object.values(node).forEach((v) => collectTypes(v, bag));
}

const normalise = (href, base) => {
  try {
    const u = new URL(href, base);
    u.hash = '';
    u.search = '';
    return u.href;
  } catch {
    return null;
  }
};

// ── robots.txt ─────────────────────────────────────────────────────────────
async function checkRobots() {
  const url = `${SITE_URL}/robots.txt`;
  const { status, body } = await get(url);
  if (status !== 200) return add('ERROR', url, 'robots', `robots.txt answered HTTP ${status}`);

  if (!/^sitemap:\s*\S+/im.test(body)) add('WARN', url, 'robots', 'No Sitemap: line');

  // Parse into groups of user-agents and their disallow rules.
  const groups = [];
  let current = null;
  let lastWasAgent = false;
  for (const raw of body.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim();
    const m = line.match(/^([a-zA-Z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const field = m[1].toLowerCase();
    const value = m[2].trim();
    if (field === 'user-agent') {
      if (!lastWasAgent) {
        current = { agents: [], disallow: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (field === 'disallow' && current) current.disallow.push(value);
    }
  }
  for (const bot of BOTS) {
    const own = groups.filter((g) => g.agents.includes(bot.toLowerCase()));
    const applicable = own.length ? own : groups.filter((g) => g.agents.includes('*'));
    if (applicable.some((g) => g.disallow.includes('/'))) {
      add('ERROR', url, 'robots', `${bot} is blocked from the whole site`);
    }
  }
}

// ── sitemap.xml ────────────────────────────────────────────────────────────
async function readSitemap() {
  const url = `${SITE_URL}/sitemap.xml`;
  const { status, body } = await get(url);
  if (status !== 200) {
    add('ERROR', url, 'sitemap', `sitemap.xml answered HTTP ${status}`);
    return [];
  }
  const entries = [...body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: decode(m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1] ?? ''),
    lastmod: (m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '').slice(0, 10),
  }));
  if (entries.length === 0) add('ERROR', url, 'sitemap', 'No <url> entries found');

  const dates = new Set(entries.map((e) => e.lastmod).filter(Boolean));
  if (entries.length > 10 && dates.size <= 2) {
    add(
      'WARN',
      url,
      'sitemap',
      `${entries.length} URLs share ${dates.size} lastmod date(s). That is a build stamp, not a per-page date.`,
    );
  }
  if (/<changefreq>|<priority>/.test(body)) {
    add('INFO', url, 'sitemap', 'changefreq/priority present. Google ignores both; safe to remove.');
  }
  return entries;
}

// ── one page ───────────────────────────────────────────────────────────────
const pages = new Map(); // url -> { links:Set<string> }

async function checkPage(url, isHome) {
  const { status, body, location, error } = await get(url);
  if (status !== 200) {
    const detail =
      status === 0 ? `request failed (${error})` : `HTTP ${status}${location ? ` -> ${location}` : ''}`;
    add('ERROR', url, 'status', `In the sitemap but answered ${detail}`);
    return;
  }
  const html = body;
  const head = html.slice(0, html.search(/<\/head>/i) > 0 ? html.search(/<\/head>/i) : html.length);

  if (!/<html[^>]*\slang=/i.test(html)) add('WARN', url, 'lang', '<html> has no lang attribute');

  // title
  const title = stripTags(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  if (!title) add('ERROR', url, 'title', 'Missing <title>');
  else {
    if (!BRAND_REQUIRED.test(title)) {
      add('WARN', url, 'title', `Title lacks the full brand ("Medicare Skin ..."): "${title}"`);
    }
    if (title.length > TITLE_MAX) add('INFO', url, 'title', `Title is ${title.length} characters`);
  }

  // meta tags
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const description = metas.find((m) => m.name === 'description')?.content ?? '';
  if (!description) add('ERROR', url, 'meta', 'Missing meta description');
  else if (description.length < DESC_MIN || description.length > DESC_MAX) {
    add('INFO', url, 'meta', `Description is ${description.length} characters`);
  }
  const robots = metas.find((m) => m.name === 'robots')?.content ?? '';
  if (/noindex/i.test(robots)) add('ERROR', url, 'index', 'Page is in the sitemap but carries noindex');

  // canonical
  const canonicals = [...head.matchAll(/<link\s[^>]*>/gi)]
    .map((m) => attrs(m[0]))
    .filter((a) => (a.rel ?? '').toLowerCase() === 'canonical');
  if (canonicals.length === 0) add('ERROR', url, 'canonical', 'Missing canonical link');
  else if (canonicals.length > 1) add('ERROR', url, 'canonical', `${canonicals.length} canonical links`);
  else if (normalise(canonicals[0].href, url) !== normalise(url, url)) {
    add('ERROR', url, 'canonical', `Canonical points elsewhere: ${canonicals[0].href}`);
  }

  // headings
  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/gi)].map((m) => stripTags(m[0]));
  if (h1s.length !== 1) add('WARN', url, 'headings', `${h1s.length} <h1> elements (expected 1)`);
  const h2s = [...html.matchAll(/<h2[\s>][\s\S]*?<\/h2>/gi)].map((m) => stripTags(m[0]));

  // restricted claims
  for (const [where, text] of [
    ['title', title],
    ['description', description],
    ...h1s.map((t) => ['h1', t]),
    ...h2s.map((t) => ['h2', t]),
  ]) {
    const hit = text.match(RESTRICTED);
    if (hit) add('WARN', url, 'claims', `"${hit[0]}" in ${where}: "${text.slice(0, 90)}"`);
  }

  // JSON-LD
  const types = new Set();
  const blocks = [
    ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
  ];
  for (const b of blocks) {
    try {
      collectTypes(JSON.parse(b[1]), types);
    } catch {
      add('ERROR', url, 'json-ld', 'A JSON-LD block does not parse');
    }
  }
  if (blocks.length === 0) add('WARN', url, 'json-ld', 'No JSON-LD on the page');
  if (isHome && blocks.length > 0) {
    const clinicTypes = ['MedicalClinic', 'MedicalBusiness', 'Physician', 'Dermatology', 'LocalBusiness'];
    if (!clinicTypes.some((t) => types.has(t))) {
      add('WARN', url, 'json-ld', `Homepage has no clinic node (found: ${[...types].join(', ') || 'none'})`);
    }
  }
  for (const t of ['AggregateRating', 'Review']) {
    if (types.has(t)) {
      add('WARN', url, 'json-ld', `${t} markup present. Remove it: no stars are shown for self-marked ratings, and NMC bars sharing reviews for promotion.`);
    }
  }

  // images
  const imgs = [...html.matchAll(/<img\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const noAlt = imgs.filter((a) => !('alt' in a)).length;
  const emptyAlt = imgs.filter((a) => 'alt' in a && a.alt.trim() === '').length;
  if (noAlt) add('WARN', url, 'images', `${noAlt} of ${imgs.length} images have no alt attribute`);
  if (imgs.length >= 4 && emptyAlt / imgs.length > 0.6) {
    add('INFO', url, 'images', `${emptyAlt} of ${imgs.length} images have empty alt. Fine for icons; content photos need a description.`);
  }

  // internal links
  const links = new Set();
  for (const m of html.matchAll(/<a\s[^>]*href=("([^"]*)"|'([^']*)')/gi)) {
    const href = decode(m[2] ?? m[3] ?? '');
    if (!href || /^(mailto:|tel:|javascript:|#)/i.test(href)) continue;
    const full = normalise(href, url);
    if (full && full.startsWith(SITE_URL)) links.add(full);
  }
  pages.set(normalise(url, url), { links });
}

async function pool(items, worker) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
      while (queue.length) await worker(queue.shift());
    }),
  );
}

// ── run ────────────────────────────────────────────────────────────────────
console.log(`Auditing ${SITE_URL}`);
await checkRobots();
const sitemap = (await readSitemap()).filter((e) => e.loc).slice(0, MAX_PAGES);
const home = normalise(`${SITE_URL}/`, SITE_URL);
await pool(sitemap, (e) => checkPage(e.loc, normalise(e.loc, e.loc) === home));

// Orphans: sitemap URLs that no other fetched page links to.
const inbound = new Map();
for (const [from, { links }] of pages) {
  for (const to of links) {
    if (to === from) continue;
    inbound.set(to, (inbound.get(to) ?? 0) + 1);
  }
}
const homeLinks = pages.get(home)?.links ?? new Set();
for (const e of sitemap) {
  const u = normalise(e.loc, e.loc);
  if (u === home || !pages.has(u)) continue;
  const count = inbound.get(u) ?? 0;
  if (count === 0) add('WARN', e.loc, 'links', 'No other page links here (orphan: reachable only through the sitemap)');
  else if (count < 3 && !homeLinks.has(u)) add('INFO', e.loc, 'links', `Only ${count} page(s) link here, and the homepage does not`);
}

const llms = await get(`${SITE_URL}/llms.txt`);
add('INFO', `${SITE_URL}/llms.txt`, 'llms.txt', llms.status === 200 ? 'Present. Harmless; Google ignores it.' : `HTTP ${llms.status}. Optional; Google ignores it.`);

// ── report ─────────────────────────────────────────────────────────────────
const order = { ERROR: 0, WARN: 1, INFO: 2 };
findings.sort((a, b) => order[a.level] - order[b.level] || a.check.localeCompare(b.check) || a.url.localeCompare(b.url));
const count = (level) => findings.filter((f) => f.level === level).length;

const lines = [
  `# SEO audit: ${SITE_URL}`,
  '',
  `Run ${new Date().toISOString()} · ${sitemap.length} sitemap URLs · ${pages.size} pages read`,
  '',
  `**${count('ERROR')} errors, ${count('WARN')} warnings, ${count('INFO')} notes**`,
  '',
  '| Level | Check | URL | Finding |',
  '| --- | --- | --- | --- |',
  ...findings.map((f) => `| ${f.level} | ${f.check} | ${f.url.replace(SITE_URL, '') || '/'} | ${f.message.replace(/\|/g, '\\|')} |`),
  '',
];
writeFileSync('seo-audit-report.md', lines.join('\n'), 'utf8');

for (const f of findings.filter((x) => x.level !== 'INFO')) {
  console.log(`${f.level.padEnd(5)} ${f.check.padEnd(9)} ${f.url.replace(SITE_URL, '') || '/'}  ${f.message}`);
}
console.log(`\n${count('ERROR')} errors, ${count('WARN')} warnings, ${count('INFO')} notes. Full report: seo-audit-report.md`);

process.exit(count('ERROR') > 0 && !WARN_ONLY ? 1 : 0);
