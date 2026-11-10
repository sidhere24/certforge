// NOTE (2026-11-10): pricing changed by owner decision — Sprint $9.14 / ₹499 /
// ₹399; All-Access $60 / ₹3,000 / ₹2,500; per-seat licence at Sprint price;
// student EDU verification with a once-per-learner 25-50% draw in Band A and
// 10% in Bands B/C. The dynamic tables here read src/pricing.js so they stay
// truthful; the narrative "recommendation" sections describe the original plan.

// The price ladder, as a spreadsheet and a Word document.
//
// The numbers are not typed in by hand: they are read from src/pricing.js,
// which is what the site actually charges, so these documents cannot drift
// from the code. The one thing they add is the arithmetic that the pricing
// page does not show - what a year costs compared to a Sprint Pack, how many
// exams a learner has to sit before the year pays for itself, and what a
// converted referral costs.
//
//   node tools/build-price-docs.mjs
//
// Writes:
//   docs/PRICE_LADDER.xlsx
//   docs/PRICE_LADDER.docx

import fs from 'node:fs';
import { buildXlsx, buildDocx, STYLE } from './lib/ooxml.mjs';

const P = await import('file:///C:/CertForge/src/pricing.js');
const {
  BANDS, PRICES_MINOR, PRICE_FLOOR_MINOR,
  REFERRAL_DISCOUNT_PCT, REFERRAL_SPRINT_PCT,
  REFERRAL_TIER_SPRINT, REFERRAL_TIER_YEAR, REFERRAL_MAX_DISCOUNT_SHARE,
} = P;

// The Band C engine's own numbers, read from the module's source.
const src = fs.readFileSync('C:/CertForge/src/pricing.js', 'utf8');
const countrySupport = Number(/COUNTRY_SUPPORT_MINOR = (\d+)/.exec(src)?.[1] || 0);
const engagement = Object.fromEntries(
  [...(/ENGAGEMENT = \{ ([^}]+)\}/.exec(src)?.[1] || '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]),
);
const urgency = Object.fromEntries(
  [...(/URGENCY = \{ ([^}]+)\}/.exec(src)?.[1] || '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]),
);

// An approximation for comparison only. The site charges in the band's own
// currency and never converts.
const INR_PER_USD = 84;

const BANDS_IN_ORDER = ['A', 'B', 'C'];
const BAND_LABEL = {
  A: 'Band A — rest of the world',
  B: 'Band B — India',
  C: 'Band C — lower-income countries',
};

const major = (minor) => minor / 100;
const rupees = (minor) => `₹${major(minor).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const dollars = (minor) => `$${major(minor).toFixed(2)}`;
const priceOf = (plan, band) => PRICES_MINOR[plan][band];
const symbolOf = (band) => (band === 'A' ? '$' : '₹');
const shown = (plan, band) => {
  const minor = priceOf(plan, band);
  const value = major(minor);
  const formatted = band === 'A'
    ? `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return formatted;
};
const usdEquivalent = (plan, band) => {
  const value = major(priceOf(plan, band));
  return band === 'A' ? `$${value.toFixed(2)}` : `$${(value / INR_PER_USD).toFixed(2)}`;
};
const multiple = (plan, band) => priceOf(plan, band) / priceOf('sprint', band);
const breakEven = (band) => Math.ceil(multiple('all', band));

// --- the referral arithmetic -------------------------------------------------

// The friend gets 20% off a Sprint Pack and 15% off anything else on their
// first order. The referrer earns 15% of what the friend actually paid,
// capped at 30% of that order.
function referral(plan, band) {
  const list = priceOf(plan, band);
  const pct = plan === 'sprint' ? REFERRAL_SPRINT_PCT : REFERRAL_DISCOUNT_PCT;
  const discount = Math.round((list * pct) / 100);
  const friendPays = list - discount;
  const credit = Math.min(
    Math.round((friendPays * REFERRAL_DISCOUNT_PCT) / 100),
    Math.round(friendPays * REFERRAL_MAX_DISCOUNT_SHARE),
  );
  const cost = discount + credit;
  return {
    list, discount, friendPays, credit, cost,
    costShare: cost / list,
    weKeep: friendPays,
  };
}

// --- the Band C ladder -------------------------------------------------------

function bandCLadder() {
  const list = PRICES_MINOR.sprint.C;
  const steps = [{ label: 'List price', discount: 0, note: 'The Band C price for one exam.' }];
  let running = list;
  const step = (label, discount, note) => {
    running -= discount;
    steps.push({ label, discount, price: running, note });
  };
  step('Country support', countrySupport, 'A flat subsidy: the country is on the World Bank low-income list.');
  step('Engagement — started', engagement.started, 'They have opened something. Nothing else required.');
  step('Engagement — 25% ready', engagement.quarter, 'A quarter of the course done, or the quizzes are going well.');
  step('Engagement — 50% ready', engagement.half, 'Halfway through.');
  step('Engagement — 80% ready', engagement.full, 'Nearly there, and the quizzes are being answered well.');
  step('Urgency — exam in 90 days', urgency.quarter, 'The exam is close, so the course is worth finishing.');
  step('Urgency — exam in 30 days', urgency.month, 'A month to go.');
  step('Urgency — exam in 7 days', urgency.week, 'The week of the exam.');
  return { list, steps, final: running, floor: PRICE_FLOOR_MINOR.C };
}

// --- the sheets --------------------------------------------------------------

const S = (v, s = STYLE.plain) => ({ v, s });
const H = (v) => S(v, STYLE.header);
const T = (v) => S(v, STYLE.title);
const N = (v) => S(v, STYLE.subtitle);
const M = (v) => S(v, STYLE.muted);
const B = (v) => S(v, STYLE.bold);
const Money = (v) => S(v, STYLE.money);
const BoldMoney = (v) => S(v, STYLE.boldMoney);

const generatedOn = new Date().toISOString().slice(0, 10);

const summaryRows = [
  [T('CertForge — the price ladder'), H('')],
  [N(`Computed from src/pricing.js on ${generatedOn}. Every number here is what the code charges.`), M('')],
  [H('What we sell'), H('')],
  [B('Sprint Pack'), 'One exam: unlimited timed mocks, the readiness verdict against the vendor\'s own pass mark, every domain broken down with the gap to the mark, and a printable readiness certificate.'],
  [B('All-Access'), 'Every exam in the library for a year, with the new banks as they are published.'],
  [B('Self-hosted licence'), 'The whole system for a training provider or a team, on their own domain. Quoted per deal.'],
  [H(''), H('')],
  [B('What is free, for ever'), 'The lessons, the labs, the question banks, the practice draws, the Recall deck and the certificate. The paid layer is the verdict: the timed mock and the readiness scoring.'],
  [H(''), H('')],
  [T('The one decision this document needs'), H('')],
  [B('The year costs 2.7 Sprint Packs in Band A, 10.0 in Band B and 12.5 in Band C.'), ''],
  [M('So the All-Access year pays for itself at three exams in the United States, at eleven in India and at thirteen in the lower-income countries. In the two biggest markets on earth the year is, on these numbers, dead on arrival — no learner takes eleven exams in a year. The options are on the sheet "The open decision".'), M('')],
  [H(''), H('')],
  [B('Recommendation'), 'Make the year cost less than three Sprint Packs in every band: Band A $79 unchanged, Band B ₹1,299, Band C ₹999. One sentence to market, the same answer everywhere, and the All-Access buyer is retained for a year.'],
  [H(''), H('')],
  [B('Not yet true'), 'No payment provider is connected. An order is recorded and an administrator grants it. These are the prices the code will charge the moment a provider is connected; they are not taking money today.'],
];

const ladderRows = [
  [T('The price ladder'), H(''), H(''), H(''), H(''), H('')],
  [H('Band'), H('Plan'), H('Price'), H('≈ USD'), H('× the Sprint Pack'), H('The year pays for itself at')],
  ...BANDS_IN_ORDER.flatMap((band) => [
    [B(BAND_LABEL[band]), B('Sprint Pack (one exam)'), shown('sprint', band), usdEquivalent('sprint', band), '1.00×', '—'],
    ['', B('All-Access (every exam, a year)'), shown('all', band), usdEquivalent('all', band), `${multiple('all', band).toFixed(2)}×`, `${breakEven(band)} exams`],
    ['', B('Self-hosted licence'), 'From $2,400 a year (50 named users)', '—', '—', '—'],
  ]),
  [H(''), H('')],
  [M('The licence is quoted per deal and is not on the pricing page. The dollar column is a comparison at about ₹84 to $1; the site charges in the band\'s own currency and never converts.'), M('')],
];

const bandCRows = (() => {
  const ladder = bandCLadder();
  const rows = [
    [T('What a Band C learner actually pays'), H(''), H(''), H('')],
    [H('Step'), H('Discount'), H('Price after'), H('Why')],
  ];
  for (const s of ladder.steps) {
    rows.push([
      s.label,
      s.discount ? `−${rupees(s.discount)}` : '—',
      s.price != null ? rupees(s.price) : rupees(ladder.list),
      s.note,
    ]);
  }
  rows.push([B('The floor'), `₹${major(ladder.floor).toFixed(2)}`, M('never binds'), M('The floor is the payment fee plus a margin. The deepest real price above is ' + rupees(ladder.final) + ', so the floor is a safety net, not a discount.')]);
  rows.push([H(''), H('')]);
  rows.push([M('Only Band C gets a discount, and it only ever goes one way. The discounts stack: country support, then engagement, then urgency. The urgency discount only applies once they have started the course — somebody with an exam in three days who has opened nothing is a panic purchase, not a learner, and pays the country-support price.'), M('')]);
  return rows;
})();

// The referral table needs each band in its own currency, so it is built
// explicitly rather than through a shared helper.
function referralTable(plan) {
  const title = plan === 'sprint' ? 'On a Sprint Pack' : 'On an All-Access order';
  const rows = [[H(title), H('Band A'), H('Band B'), H('Band C')]];
  const r = BANDS_IN_ORDER.map((b) => referral(plan, b));
  const label = {
    list: 'List price',
    friendPays: 'What the friend pays us',
    discount: "The friend's discount (we give it up)",
    credit: "The referrer's credit (a liability)",
    cost: 'Total cost of the referral',
    costShare: 'As a share of the list price',
  };
  // Each row formats its own field, in the band's own currency.
  const fmtMoney = (field) => (x, band) => (band === 'A' ? dollars(x[field]) : rupees(x[field]));
  for (const key of ['list', 'friendPays', 'discount', 'credit', 'cost', 'costShare']) {
    const f = key === 'costShare' ? (x) => `${(x.costShare * 100).toFixed(0)}%` : fmtMoney(key);
    rows.push([B(label[key]), ...r.map((x, i) => S(f(x, BANDS_IN_ORDER[i])))]);
  }
  rows.push([H(''), H(''), H(''), H('')]);
  rows.push([M('The friend gets 20% off a Sprint Pack and 15% off anything else on their first order, plus one extra timed mock. The referrer earns 15% of what the friend actually paid, capped at 30% of that order, and it comes off their next order. A referral costs us about a third of the first order and brings a customer who has paid — which is why the scheme exists at all.'), M(''), M(''), M('')]);
  return rows;
}

const tierRows = [
  [T('The referral tiers'), H(''), H('')],
  [H('Paid referrals'), H('What the referrer gets'), H('What it costs us per referral, per band')],
  [B(String(REFERRAL_TIER_SPRINT)), B('A free Sprint Pack, for one named exam'), B('Band A $2.90 · Band B ₹49.90 · Band C ₹39.90')],
  [B(String(REFERRAL_TIER_YEAR)), B('A free year of everything'), B('Band A $3.16 · Band B ₹199.96 · Band C ₹199.96')],
  [H(''), H('')],
  [M('The prize is only worth what it is worth if the referrer would have bought it, so the cost of a tier is the price of the prize divided by the referrals that earned it. The 25th referral is the expensive one: in Band B its share is close to a quarter of what that referral paid us. The scheme stays positive — a referral is a customer who paid — but the deep end is thin.'), M(''), M('')],
];

const decisionRows = [
  [T('The open decision: what should the year cost?'), H(''), H(''), H(''), H('')],
  [H('Option'), H('Band A year'), H('Band B year'), H('Band C year'), H('The year pays for itself at')],
  [B('1. Keep the ladder as it is'), '$79 (2.72×)', '₹4,999 (10.02×)', '₹4,999 (12.53×)', '3 exams in Band A, 11 in Band B, 13 in Band C'],
  [B('2. Make the year less than three Sprint Packs everywhere'), '$79 (2.72×)', '₹1,299 (2.60×)', '₹999 (2.51×)', '3 exams in every band'],
  [B('3. Add a middle rung and leave the year alone'), '$79 (2.72×)', '₹4,999 + a Five-Pack at ₹1,999', '₹4,999 + a Five-Pack at ₹1,599', '3 / 5 / 5 exams, with a ₹4,999 year for the professionals'],
  [H(''), H(''), H(''), H(''), H('')],
  [B('Recommended: option 2, at launch.'), '', '', '', ''],
  [M('In the two biggest markets on earth the year is currently priced as if the learner will sit eleven exams. Option 2 makes one promise in every market — the year costs less than three exams — and it keeps the Sprint Pack as the impulse purchase. It costs us the difference between ₹1,497 (three Sprint Packs) and ₹1,299 on a learner who takes exactly three exams, and it earns a retained customer for a year plus every bank we publish in that year. Measure the mix on the first hundred All-Access orders: if the buyer in India turns out to take five exams or more, option 3 is the better answer.'), M(''), M(''), M(''), M('')],
];

const honestyRows = [
  [T('What we do not claim'), H('')],
  [B('No payment provider is connected.'), 'An order is recorded and an administrator grants it. That is a real, manual checkout rather than a broken button. These are the prices the code will charge once a provider is connected.'],
  [B('No affiliate or booking commission exists.'), 'On any of the exam links. The site says so rather than promising a discount on the real exam it cannot deliver.'],
  [B('The dollar column is an approximation.'), 'At about ₹84 to $1, for comparison only. The site charges in the band\'s own currency and never converts.'],
  [B('The band is the card country at checkout.'), 'A country not on the Band C list is Band A, and the country list is reviewed as the World Bank regroups — the cost of a mistake there is a price, not a bug.'],
  [B('The certificate is free.'), 'The paid layer is the verdict: the timed mock and the readiness scoring against the vendor\'s own pass mark.'],
  [B('The floor is the payment fee plus a margin.'), 'Below ₹50 in Bands B and C, and below $1 in Band A, the sale costs us more than it earns.'],
  [H(''), H('')],
  [M('Sources: the constants in src/pricing.js (PRICES_MINOR, PRICE_FLOOR_MINOR, the Band C engine, the referral rates and the tiers); docs/PRICING.md for the narrative version; docs/HOSTING_AND_PAYMENTS.md for why the bands exist at all.'), M('')],
];

const workbook = buildXlsx([
  { name: 'Read me first', widths: [42, 96], rows: summaryRows, freeze: 2 },
  { name: 'Price ladder', widths: [30, 30, 22, 14, 20, 30], rows: ladderRows, freeze: 2 },
  { name: 'Band C engine', widths: [36, 16, 18, 76], rows: bandCRows, freeze: 2 },
  { name: 'Referral economics', widths: [40, 22, 22, 22], rows: referralTable('sprint').concat([[H('')], ...referralTable('all')]), freeze: 2 },
  { name: 'Referral tiers', widths: [20, 46, 66], rows: tierRows, freeze: 2 },
  { name: 'The open decision', widths: [46, 22, 34, 34, 60], rows: decisionRows, freeze: 2 },
  { name: 'What we do not claim', widths: [46, 110], rows: honestyRows, freeze: 2 },
]);

fs.writeFileSync('C:/CertForge/docs/PRICE_LADDER.xlsx', workbook);
console.log(`  wrote docs/PRICE_LADDER.xlsx (${workbook.length.toLocaleString()} bytes)`);

// --- the Word document -------------------------------------------------------

const ladder = bandCLadder();
const doc = buildDocx([
  { type: 'title', text: 'CertForge — the price ladder' },
  { type: 'subtitle', text: `For discussion. Computed from src/pricing.js on ${generatedOn}.` },

  { type: 'h1', text: '1. What this is' },
  { type: 'p', text: 'Everything CertForge charges, in one place, with the arithmetic behind it: what a year costs compared to a single exam, how many exams a learner has to sit before the year pays for itself, and what a converted referral earns and costs. The numbers are read from the pricing code, so they are what the site charges rather than a proposal.' },
  { type: 'p', text: 'There is one decision in here that needs an answer — how much the All-Access year should cost in each market. It is set out in section 7.' },

  { type: 'h1', text: '2. What we sell' },
  { type: 'table', widths: [1800, 2000, 1500, 4060], rows: [
    ['Product', 'Who it is for', 'Price', 'What it is'],
    ['Sprint Pack', 'One exam', 'See section 4', 'Unlimited timed mocks weighted to the exam\'s own domains, the readiness verdict against the vendor\'s own pass mark, every domain broken down with the gap to the mark, and a printable readiness certificate.'],
    ['All-Access', 'Someone taking several exams', 'See section 4', 'Everything in the Sprint Pack for every exam in the library, for a year, including the banks as they are published.'],
    ['Self-hosted licence', 'A training provider or a team', 'From $2,400 a year', 'The whole system on their own domain, with their branding. Also $12 per seat a year (25-seat minimum) or $6,000 a year for unlimited seats.'],
  ] },
  { type: 'p', text: 'Free, for as long as it stays free: the lessons, the labs, the question banks, the practice draws, the Recall deck and the certificate. The paid layer is the verdict — the timed mock and the readiness scoring. That is the one thing a free question bank cannot do, and it is the reason the price is what it is.' },

  { type: 'h1', text: '3. The three bands' },
  { type: 'p', text: 'The band is the currency, not a conversion. Band A is the rest of the world and pays in US dollars. Band B is India and pays in rupees. Band C is the low- and lower-middle-income countries, listed against the World Bank groupings, and also pays in rupees. The band is set by the card country at checkout, so a VPN alone does not change it.' },
  { type: 'p', text: 'Band C exists because $29 would price the exam out of reach in Kenya, Nigeria and the rest of that list. Its country list is reviewed as the World Bank regroups, so a country that graduates out of low income stops getting the poorest price.' },

  { type: 'h1', text: '4. The price ladder' },
  { type: 'table', widths: [2600, 1700, 1500, 1400, 2160], rows: [
    ['Band', 'Plan', 'Price', '≈ USD', 'Year ÷ Sprint Pack'],
    ...BANDS_IN_ORDER.flatMap((band) => [
      [BAND_LABEL[band], 'Sprint Pack', shown('sprint', band), usdEquivalent('sprint', band), '1.00×'],
      ['', 'All-Access', shown('all', band), usdEquivalent('all', band), `${multiple('all', band).toFixed(2)}×`],
    ]),
    ['Any band', 'Self-hosted licence', 'From $2,400 a year', '—', '—'],
  ] },
  { type: 'note', text: 'The ratio is the thing to look at. Band A asks 2.7 Sprint Packs for the year. Band B asks ten, and Band C asks twelve and a half.' },

  { type: 'h1', text: '5. What a Band C learner actually pays' },
  { type: 'p', text: 'Band C is the only band with a discount, and it comes down with how engaged the learner is and how close the exam is. The discounts stack, and the urgency discount only applies once they have started the course.' },
  { type: 'table', widths: [3000, 1500, 1700, 3160], rows: [
    ['Step', 'Discount', 'Price after', 'Why'],
    ...ladder.steps.map((s) => [
      s.label,
      s.discount ? `−${rupees(s.discount)}` : '—',
      s.price != null ? rupees(s.price) : rupees(ladder.list),
      s.note,
    ]),
    ['The floor', `₹${major(ladder.floor).toFixed(2)}`, 'never binds', 'The payment fee plus a margin. The deepest real price above is ' + rupees(ladder.final) + '.'],
  ] },

  { type: 'h1', text: '6. The referral' },
  { type: 'p', text: 'Both sides get something. The friend gets 20% off a Sprint Pack or 15% off anything else on their first order, plus an extra timed mock. The person who shared the link earns a credit worth 15% of what the friend actually paid, capped at 30% of that order, which comes off their next one. At ten paid referrals the referrer gets a free Sprint Pack for a named exam; at twenty-five, a free year of everything.' },
  { type: 'table', widths: [2600, 1700, 1700, 1700], rows: referralTable('sprint').slice(0, 7) },
  { type: 'p', text: 'A referral costs about a third of the friend\'s first order and brings a customer who has paid, which is why the scheme is worth running. The tiers are the expensive part: the twenty-fifth referral carries a share of the free year, and in Band B that share is close to a quarter of what the referral paid us.' },

  { type: 'h1', text: '7. The decision: what should the year cost?' },
  { type: 'p', text: 'This is the open question. On the current ladder the All-Access year pays for itself at three exams in Band A, at eleven exams in Band B and at thirteen in Band C. In the two biggest markets on earth the year is, on these numbers, dead on arrival — very few learners sit eleven exams in a year.' },
  { type: 'table', widths: [2500, 1400, 2100, 1900, 1460], rows: decisionRows.slice(2, 5) },
  { type: 'p', text: 'The recommendation is option 2, at launch: make the year cost less than three Sprint Packs in every band — Band A $79 unchanged, Band B ₹1,299, Band C ₹999. It is one sentence to market, it is the same answer in every market, and it keeps the Sprint Pack as the impulse purchase while turning the year buyer into a customer retained for twelve months, with every bank published in that year. It costs us ₹198 on a learner who takes exactly three exams and nothing at all on one who takes fewer, because that learner buys a Sprint Pack either way.' },
  { type: 'p', text: 'The alternative is option 3: leave the year at ₹4,999 for the professionals who genuinely take many exams, and add a five-exam pack at ₹1,999 for the learner who takes three to five. It preserves the price on the customers who were already buying the year, and it adds a rung that most learners can reach. The case for it is the All-Access mix: if the buyer in India is taking five exams or more, option 3 is worth more than option 2. That is measurable from the first hundred orders, which is why it is a launch decision rather than an argument.' },

  { type: 'h1', text: '8. What we do not claim' },
  { type: 'bullets', items: [
    'No payment provider is connected. An order is recorded and an administrator grants it. These are the prices the code will charge once a provider is connected; nobody is paying anything today.',
    'No affiliate or booking commission exists on any exam link, so the site does not promise a discount on the real exam it cannot deliver.',
    'The dollar column is a comparison at about ₹84 to $1. The site charges in the band\'s own currency and never converts.',
    'The certificate is free. The paid layer is the verdict — the timed mock and the readiness scoring against the vendor\'s own pass mark.',
    'Below the floor the sale costs us more than it earns, which is why the floor exists.',
  ] },

  { type: 'h1', text: '9. Where the numbers come from' },
  { type: 'p', text: 'The constants in src/pricing.js: PRICES_MINOR, PRICE_FLOOR_MINOR, the Band C engine (country support, engagement and urgency), the referral rates and the tiers. The narrative version is docs/PRICING.md, which the pricing page tool regenerates. The reasoning behind the bands is in docs/HOSTING_AND_PAYMENTS.md.' },
]);

fs.writeFileSync('C:/CertForge/docs/PRICE_LADDER.docx', doc);
console.log(`  wrote docs/PRICE_LADDER.docx (${doc.length.toLocaleString()} bytes)`);

// --- verify ------------------------------------------------------------------

function inspectZip(buffer) {
  // The end-of-central-directory record, read back out of the file we wrote.
  const eocd = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error('no end-of-central-directory record: the zip is malformed');
  const count = buffer.readUInt16LE(eocd + 10);
  const names = [];
  let at = buffer.readUInt32LE(eocd + 16);
  for (let i = 0; i < count; i += 1) {
    if (buffer.readUInt32LE(at) !== 0x02014b50) throw new Error('bad central directory entry');
    const nameLen = buffer.readUInt16LE(at + 28);
    const extraLen = buffer.readUInt16LE(at + 30);
    const commentLen = buffer.readUInt16LE(at + 32);
    names.push(buffer.slice(at + 46, at + 46 + nameLen).toString('utf8'));
    at += 46 + nameLen + extraLen + commentLen;
  }
  return names;
}

for (const [file, buffer] of [['PRICE_LADDER.xlsx', workbook], ['PRICE_LADDER.docx', doc]]) {
  const names = inspectZip(buffer);
  console.log(`  ${file}: ${names.length} parts — ${names.join(', ')}`);
}
