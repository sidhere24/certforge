// End-to-end check for the catalogue search and the vendor filter.
//
// The rule: a learner typing "SC - 300", "sc 300", "sc300" or "SAA C03" must
// find the course, and selecting a vendor chip must never leave the page
// blank.
//
// Usage: node tools/test-catalog-search.mjs [baseUrl]
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
let pass = 0;
let fail = 0;
function check(label, cond, extra = '') {
  if (cond) { pass++; console.log(`  PASS  ${label}`); }
  else { fail++; console.log(`  FAIL  ${label}${extra ? ' :: ' + extra : ''}`); }
}

// The same normalisation the browser applies, so the test proves the rule and
// not the implementation.
const normalise = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');

const html = await (await fetch(`${BASE}/catalog`)).text();

const rows = [...html.matchAll(/<a class="crow" data-vendor="([a-z]+)" data-search="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
  .map((m) => ({ vendor: m[1], search: m[2], text: m[3].replace(/<[^>]+>/g, ' ') }));
check('the catalogue rendered rows with a search key', rows.length > 0, `${rows.length} rows`);

const chips = [...html.matchAll(/class="chip[^"]*"[^>]*data-vendor="([a-z]+)"[^>]*>([\s\S]*?)<\/button>/g)]
  .map((m) => ({ vendor: m[1], label: m[2].replace(/<[^>]+>/g, ' ').trim() }));
check('vendor chips rendered', chips.length >= 2, JSON.stringify(chips.map((c) => c.vendor)));

// Every chip must have a visible label and a count - a chip that renders blank
// is what made the Microsoft filter unusable.
for (const c of chips) {
  check(`chip "${c.vendor}" has a label and a count`, /[A-Za-z]/.test(c.label) && /\d/.test(c.label), JSON.stringify(c.label));
}

// Every chip must match at least one row, or selecting it would empty the list.
for (const c of chips) {
  if (c.vendor === 'all') continue;
  const n = rows.filter((r) => r.vendor === c.vendor).length;
  check(`chip "${c.vendor}" matches ${n} row(s)`, n > 0);
}

// The search: a course must be findable however the code is typed.
const searchFor = (q) => rows.filter((r) => r.search.includes(normalise(q))).length;
check('"sc-300" finds the SC-300 course', searchFor('sc-300') > 0);
check('"SC - 300" finds it too', searchFor('SC - 300') > 0);
check('"SC 300" finds it too', searchFor('SC 300') > 0);
check('"sc300" finds it too', searchFor('sc300') > 0);
check('"SC300" (upper) finds it too', searchFor('SC300') > 0);
check('"identity" finds the identity course', searchFor('identity') > 0);
check('"aws" finds the AWS courses', searchFor('aws') > 0);
check('a nonsense query finds nothing', searchFor('zzzznotacourse') === 0);
check('the empty-state element exists', html.includes('id="catalogEmpty"'));

// The script tag must be cache-busting, or a browser keeps an old app.js.
const etag = (await fetch(`${BASE}/assets/app.js`, { headers: { 'if-none-match': 'W/"nope"' } })).headers.get('etag');
check('assets/app.js sends an ETag', !!etag, String(etag));
const cacheControl = (await fetch(`${BASE}/assets/app.js`)).headers.get('cache-control');
check('assets revalidate rather than sit in the cache', /must-revalidate/.test(cacheControl || ''), String(cacheControl));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
