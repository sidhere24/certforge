// Check the "taking" research against the pages it claims to come from.
//
// A model that can browse will still write things the page does not say -
// it will name the proctoring vendor when the page only says "online
// proctored", and it will attach a number to a page that carries none. The
// only defence is to read the page back and check.
//
// This fetches each source page and looks for the numbers the research
// states. A number that is not on the page is flagged.
//
//   node tools/verify-taking.mjs            (every contract with a taking block)
//   node tools/verify-taking.mjs --exam=CCNA
import fs from 'node:fs';

const only = (process.argv.find((a) => a.startsWith('--exam=')) || '').split('=')[1];
const contracts = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/EXAM_CONTRACTS.json', 'utf8'));

const toText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')
  .toLowerCase();

const pageCache = new Map();
async function pageText(url) {
  if (pageCache.has(url)) return pageCache.get(url);
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' },
      signal: AbortSignal.timeout(30000),
    });
    const html = await res.text();
    const text = res.ok ? toText(html) : '';
    pageCache.set(url, { status: res.status, text });
    return pageCache.get(url);
  } catch (e) {
    pageCache.set(url, { status: 0, text: '' });
    return pageCache.get(url);
  }
}

// The numbers a claim rests on: minutes, counts, scores, dates.
//
// Not every number is a claim. An examination code carries numbers
// ("200-301", "350-401"), a year is a year, and a number written with a
// decimal point is a version or a price. Those are excluded, because the
// point of the check is to catch a number the page does not support - and a
// flag on every examination code would flag all of them.
function numbersIn(text) {
  const out = new Set();
  const blob = String(text);
  // The examination codes, taken out first so their digits are not counted.
  const withoutCodes = blob.replace(/\b\d{3}-\d{3}\b/g, ' ');
  for (const m of withoutCodes.matchAll(/\b(\d{1,4})\b/g)) {
    const n = Number(m[1]);
    if (n < 2 || n > 9000) continue;
    if (/^(19|20)\d{2}$/.test(m[1])) continue;  // a year
    if (blob.includes(`${n}.`) && !blob.includes(`${n}.0`)) continue;  // a version or a decimal
    out.add(n);
  }
  return [...out];
}

let checked = 0;
let clean = 0;
const flagged = [];

const targets = Object.entries(contracts)
  .filter(([exam, c]) => c.taking && (!only || exam === only));

for (const [exam, contract] of targets) {
  const sources = Object.values(contract.sources || {}).filter((s) => /^https?:/.test(String(s)));
  if (!sources.length) { flagged.push({ exam, why: 'no source URLs' }); continue; }

  // The text of every source page, joined. Every one of them is read: a
  // number the body publishes on its scoring page is not missing because
  // the exam page was the one that was fetched.
  let joined = '';
  let reachable = 0;
  let unread = 0;
  for (const url of sources) {
    const page = await pageText(url);
    if (page.status === 200) { reachable += 1; joined += ` ${page.text}`; }
    else unread += 1;
  }
  if (!reachable) { flagged.push({ exam, why: 'no source page could be read' }); continue; }

  // Every number the research states, checked against the pages.
  const takingText = Object.values(contract.taking).filter(Boolean).join(' ');
  const stated = numbersIn(takingText);
  const unsupported = stated.filter((n) => !joined.includes(String(n)));

  checked += 1;
  if (!unsupported.length) { clean += 1; continue; }
  flagged.push({ exam, why: `these numbers are not on the pages it cites: ${unsupported.join(', ')}` });
}

console.log(`${checked} examinations checked against their own sources; ${clean} carry only numbers the pages support.`);
if (flagged.length) {
  console.log(`\n${flagged.length} to look at:`);
  for (const f of flagged) console.log(`  ${f.exam.padEnd(20)} ${f.why}`);
}
console.log('\nThe ones flagged need a human eye, not a script: a number can be absent from the page');
console.log('because the page states it in a form the reader cannot see, and because a number can be');
console.log('right and the page unreachable. Each one is checked before it is published.');
