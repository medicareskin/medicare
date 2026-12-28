import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
// Files actually reachable from a route; unused components are ignored.
const resolve = (from, spec) => {
  const base = spec.startsWith('@/') ? path.join('src', spec.slice(2)) : spec.startsWith('.') ? path.join(path.dirname(from), spec) : null;
  return base && ['', '.tsx', '.ts', '.jsx', '.js'].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
};
const live = [];
const queue = walk('src/app').filter((f) => /\.tsx?$/.test(f));
while (queue.length) {
  const f = queue.pop();
  if (live.includes(f) || !/\.[jt]sx?$/.test(f)) continue;
  live.push(f);
  for (const [, spec] of fs.readFileSync(f, 'utf8').matchAll(/(?:from|import)\s*['"]([^'"]+)['"]/g)) {
    const r = resolve(f, spec);
    if (r) queue.push(r);
  }
}

test('Live pages carry no claims barred by the NMC guidelines of 6 Oct 2026', () => {
  const barred = /US[- ]?FDA|zero (social |required )?downtime|most esteemed|premier center|Real Results|happy patients|99% success/i;
  for (const f of live) {
    const hit = fs.readFileSync(f, 'utf8').match(barred);
    assert.equal(hit, null, `${f}: "${hit?.[0]}"`);
  }
});

test('Booking consent is not pre-ticked and links to the privacy policy', () => {
  const form = fs.readFileSync('src/components/BookingForm.tsx', 'utf8');
  assert.match(form, /\[serviceConsent, setServiceConsent\] = useState\(false\)/);
  assert.match(form, /href="\/privacy-policy\/"/);
});

test('Served URLs match the trailing-slash canonicals, and every legacy page redirects', () => {
  const config = fs.readFileSync('next.config.ts', 'utf8');
  assert.match(config, /trailingSlash: true/);
  for (const f of fs.readdirSync('src/pages').filter((x) => x.endsWith('.jsx'))) {
    assert.ok(config.includes(`'/${f.replace('.jsx', '')}'`), `No redirect for legacy page ${f}`);
  }
});

test('Google Maps is embedded from one component and loads lazily', () => {
  const map = fs.readFileSync('src/components/MapOnTap.tsx', 'utf8').split('export function BrandMap(')[1];
  assert.match(map, /<iframe[^>]*loading="lazy"/);
  for (const f of live.filter((x) => !x.endsWith('MapOnTap.tsx'))) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /<iframe/, f);
});
