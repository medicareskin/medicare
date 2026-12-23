import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = (f) => fs.readFileSync(f, 'utf8');

test('Website Kit v2 shell: brand header, footer and one WhatsApp button in the layout', () => {
  const layout = file('src/app/layout.tsx');
  assert.match(layout, /<BrandHeader\/>/);
  assert.match(layout, /<BrandFooter\/>/);
  assert.match(layout, /<WhatsAppFab\/>/);
  assert.doesNotMatch(layout, /<FloatingWidgets\/>|<MobileActions\/>/, 'only one floating contact button (kit P1-06)');
  assert.match(layout, /brand-v2\.css/);
});

test('Brand booking form: unticked consent, privacy link, 10-digit mobile check, request wording', () => {
  const form = file('src/components/brand/BrandBookingForm.tsx');
  assert.match(form, /\[consent, setConsent\] = useState\(false\)/);
  assert.match(form, /href="\/privacy-policy\/"/);
  assert.match(form, /\^\[6-9\]\\d\{9\}\$/);
  assert.match(form, /not a confirmed appointment/);
  assert.match(form, /\/api\/appointment-requests\//);
  assert.match(form, /data-clarity-mask="true"/);
});

test('Fees are shown only when approved by the clinic', () => {
  const fees = file('src/app/fees/page.tsx');
  assert.match(fees, /approvedFeeLabel/);
  assert.doesNotMatch(fees, /₹\s?\d/, 'no hard-coded rupee amounts');
  assert.doesNotMatch(file('next.config.ts'), /'\/fees', '\/treatment-cost-guide\/'/, '/fees/ is a real page now');
});

test('Clarity loads only with a project id and the visitor\'s consent', () => {
  const c = file('src/components/ConsentedAnalytics.tsx');
  assert.match(c, /NEXT_PUBLIC_CLARITY_PROJECT_ID/);
  assert.match(c, /localStorage\.getItem\(KEY\)/);
  assert.match(c, /consentv2/);
  assert.match(c, /ad_Storage: 'denied'/);
});

test('Brand stylesheet is scoped: no bare kit classes that collide with globals.css', () => {
  const css = file('src/styles/brand-v2.css');
  assert.doesNotMatch(css, /^\.(btn|container|section|hero|faq|card)\b/m);
});
