#!/usr/bin/env node
/**
 * Records the doctor's approval of one or more patient guides and switches
 * them on. It edits the guide's data file in lib/content/guides/.
 *
 *   node scripts/approve-guides.mjs --date=2027-01-12 laser-toning-for-melasma
 *   node scripts/approve-guides.mjs --date=2027-01-12 --drafts          every guide that is switched off
 *   node scripts/approve-guides.mjs --date=2027-01-12 --all             every guide, live ones included
 *   node scripts/approve-guides.mjs --date=2027-01-12 --byline=written hormonal-cystic-acne-adults
 *   node scripts/approve-guides.mjs --off laser-toning-for-melasma     hide a guide again
 *   add --dry-run to print what would change and write nothing
 *
 * Use it only for a guide Dr. Sujay M has read and approved. The page will
 * then state, under her name and council number, that she reviewed it on
 * that date.
 *
 * What it sets:
 *   live           true
 *   lastReviewed   the date given
 *   datePublished  the date given, unless the guide already has one
 *   byline         only when --byline is passed
 *   confirm        emptied; the open clinic questions are printed first so
 *                  they can be kept (see OPEN-QUESTIONS.md)
 *
 * Use it again with a new --date when the doctor re-checks a guide later.
 * Needs Node 18 or later. No dependencies.
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const guidesDir = [join(here, '../lib/content/guides'), join(here, '../src/lib/content/guides')].find(existsSync);
if (!guidesDir) {
  console.error('Cannot find lib/content/guides next to scripts/.');
  process.exit(2);
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const dryRun = flag('dry-run');
const off = flag('off');
const date = value('date');
const byline = value('byline');
const slugsGiven = args.filter((a) => !a.startsWith('--'));
const available = readdirSync(guidesDir)
  .filter((f) => f.endsWith('.ts') && !['index.ts', 'types.ts'].includes(f))
  .map((f) => f.replace(/\.ts$/, ''));
const isOff = (slug) => /^  live: false,$/m.test(readFileSync(join(guidesDir, `${slug}.ts`), 'utf8'));
// --drafts leaves live guides alone, so their review dates do not move.
const slugs = flag('all') ? available : flag('drafts') ? available.filter(isOff) : slugsGiven;

function fail(message) {
  console.error(message);
  process.exit(2);
}

if (flag('drafts') && slugs.length === 0) {
  console.log('No guide is switched off. Nothing to do.');
  process.exit(0);
}
if (slugs.length === 0) fail('Name at least one guide, or pass --drafts or --all. Guides:\n  ' + available.join('\n  '));
const unknown = slugs.filter((s) => !available.includes(s));
if (unknown.length) fail(`No such guide: ${unknown.join(', ')}`);
if (byline && !['reviewed', 'written'].includes(byline)) fail('--byline must be reviewed or written');
if (!off) {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    fail('Pass the date the doctor approved it, e.g. --date=2027-01-12');
  }
  if (Date.parse(date) > Date.now() + 86_400_000) fail(`${date} is in the future.`);
}

const FIELD = {
  live: /^  live: (?:true|false),$/m,
  datePublished: /^  datePublished: (null|'\d{4}-\d{2}-\d{2}'),$/m,
  lastReviewed: /^  lastReviewed: (?:null|'\d{4}-\d{2}-\d{2}'),$/m,
  byline: /^  byline: '(?:reviewed|written)',$/m,
  confirm: /^  confirm: \[(?:\],|[\s\S]*?\n  \],)$/m,
};

let changed = 0;
for (const slug of slugs) {
  const file = join(guidesDir, `${slug}.ts`);
  let text = readFileSync(file, 'utf8');
  const missing = Object.entries(FIELD).filter(([, re]) => !re.test(text)).map(([name]) => name);
  if (missing.length) {
    console.error(`${slug}: cannot find ${missing.join(', ')}. The file layout has changed; edit it by hand.`);
    process.exitCode = 1;
    continue;
  }

  if (off) {
    text = text.replace(FIELD.live, '  live: false,');
    console.log(`${slug}: switched off`);
  } else {
    const open = [...text.match(FIELD.confirm)[0].matchAll(/^    (['"])(.*)\1,$/gm)].map((m) =>
      m[2].replace(/\\(['"])/g, '$1'),
    );
    const published = text.match(FIELD.datePublished)[1];
    text = text
      .replace(FIELD.live, '  live: true,')
      .replace(FIELD.lastReviewed, `  lastReviewed: '${date}',`)
      .replace(FIELD.datePublished, `  datePublished: ${published === 'null' ? `'${date}'` : published},`)
      .replace(FIELD.confirm, '  confirm: [],');
    if (byline) text = text.replace(FIELD.byline, `  byline: '${byline}',`);
    console.log(`${slug}: approved, last reviewed ${date}${published === 'null' ? ', published the same day' : ''}`);
    if (open.length) {
      console.log(`  ${open.length} clinic question(s) left open:`);
      for (const q of open) console.log(`   - ${q}`);
    }
  }
  if (!dryRun) writeFileSync(file, text);
  changed += 1;
}
console.log(`${dryRun ? 'Dry run: would change' : 'Changed'} ${changed} of ${slugs.length} guide file(s).${dryRun ? '' : ' Commit and deploy.'}`);
