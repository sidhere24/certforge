import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BANDS, PRICES_MINOR, bandForCountry, bandForLanguage, bandForRequest, formatPrice, priceFor,
} from '../../src/pricing.js';

test('India is band B, listed low-income countries C, everyone else A', () => {
  assert.equal(bandForCountry('IN'), 'B');
  assert.equal(bandForCountry('ke'), 'C');
  assert.equal(bandForCountry('US'), 'A');
  assert.equal(bandForCountry(''), null);
});

test('language is only the weak fallback signal', () => {
  assert.equal(bandForLanguage('en-IN,en;q=0.9'), 'B');
  assert.equal(bandForLanguage('en-US,en;q=0.9'), null);
  assert.equal(bandForLanguage(''), null);
});

test('a band the visitor chose beats the country header', () => {
  const req = { headers: { cookie: 'lms_band=C', 'cf-ipcountry': 'IN' } };
  assert.deepEqual(bandForRequest(req), { band: 'C', source: 'choice' });
});

test('an auto-detected band is labelled auto, not choice', () => {
  const req = { headers: { cookie: 'lms_band=C; lms_region=auto', 'cf-ipcountry': 'IN' } };
  assert.deepEqual(bandForRequest(req), { band: 'C', source: 'auto' });
});

test('the country header decides when nothing was chosen', () => {
  assert.deepEqual(bandForRequest({ headers: { 'cf-ipcountry': 'IN' } }), { band: 'B', source: 'country' });
});

test('the default is band A and it says so', () => {
  assert.deepEqual(bandForRequest({ headers: {} }), { band: 'A', source: 'default' });
});

test('every plan has a price in every band, and the formatter shows it', () => {
  for (const plan of ['sprint', 'all']) {
    for (const band of ['A', 'B', 'C']) {
      assert.equal(priceFor(plan, band), PRICES_MINOR[plan][band]);
      const text = formatPrice(plan, band);
      assert.ok(text.startsWith(BANDS[band].symbol), text);
    }
  }
});

test('an unknown band falls back to A; an unknown plan has no price', () => {
  assert.equal(priceFor('sprint', 'Z'), PRICES_MINOR.sprint.A);
  assert.equal(priceFor('nope', 'A'), null);
  assert.equal(formatPrice('nope', 'A'), '');
});
