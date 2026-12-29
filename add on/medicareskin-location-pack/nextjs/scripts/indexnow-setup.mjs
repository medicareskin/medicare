#!/usr/bin/env node
/**
 * One-time IndexNow setup. Run from the project root:
 *
 *   node scripts/indexnow-setup.mjs
 *
 * It creates public/<key>.txt, which proves to Bing that the site owner
 * holds the key. The key is not a secret: IndexNow requires it to be
 * publicly readable. Commit the file, deploy, then store the same key as
 * INDEXNOW_KEY in GitHub (Settings > Secrets and variables > Actions) so the
 * workflow can submit URLs after each production deploy.
 *
 * IndexNow notifies Bing, and the engines that share its feed, that a URL
 * changed. Google does not use it; Google reads the sitemap.
 */

import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const publicDir = join(process.cwd(), 'public');
if (!existsSync(publicDir)) mkdirSync(publicDir, { recursive: true });

// Reuse an existing key file rather than creating a second one.
const existing = readdirSync(publicDir).find((name) => {
  if (!/^[a-f0-9]{32}\.txt$/.test(name)) return false;
  return readFileSync(join(publicDir, name), 'utf8').trim() === name.replace('.txt', '');
});

const key = existing ? existing.replace('.txt', '') : randomBytes(16).toString('hex');
if (!existing) writeFileSync(join(publicDir, `${key}.txt`), key, 'utf8');

console.log(existing ? 'Found an existing IndexNow key file.' : 'Created an IndexNow key file.');
console.log(`  File:   public/${key}.txt`);
console.log(`  Key:    ${key}`);
console.log('');
console.log('Next steps:');
console.log('  1. Commit public/' + key + '.txt and deploy.');
console.log('  2. Open https://www.medicareskin.com/' + key + '.txt and check it shows the key.');
console.log('  3. Add a GitHub Actions secret named INDEXNOW_KEY with the key above.');
console.log('  4. Run: INDEXNOW_KEY=' + key + ' node scripts/indexnow-submit.mjs --dry-run');
