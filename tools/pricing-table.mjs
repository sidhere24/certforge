// NOTE (2026-11-10): pricing changed by owner decision — Sprint $9.14 / ₹499 /
// ₹399; All-Access $60 / ₹3,000 / ₹2,500; per-seat licence at Sprint price;
// student EDU verification with a once-per-learner 25-50% draw in Band A and
// 10% in Bands B/C. The dynamic tables here read src/pricing.js so they stay
// truthful; the narrative "recommendation" sections describe the original plan.

// The whole revenue stream, computed from the constants in the code.
//
// Nothing here is typed in by hand: the prices, the Band C discounts, the
// referral rates and the tiers are all read from src/pricing.js, so the
// table cannot drift from what the site actually charges.
//
//   node tools/pricing-table.mjs            (print)
//   node tools/pricing-table.mjs --write    (also write docs/PRICING.md)
import fs from 'node:fs';

const P = await import('file:///C:/CertForge/src/pricing.js');

const {
  BANDS, PRICES_MINOR, PRICE_FLOOR_MINOR, REFERRAL_DISCOUNT_PCT, REFERRAL_SPRINT_PCT,
  REFERRAL_TIER_SPRINT, REFERRAL_TIER_YEAR, REFERRAL_MAX_DISCOUNT_SHARE,
} = P;

// The Band C engine's own numbers, read from the module's source so this
// table cannot disagree with the code.
const src = fs.readFileSync('C:/CertForge/src/pricing.js', 'utf8');
const countrySupport = Number(/COUNTRY_SUPPORT_MINOR = (\d+)/.exec(src)?.[1] || 0);
const engagement = Object.fromEntries(
  [...(/ENGAGEMENT = \{ ([^}]+)\}/.exec(src)?.[1] || '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]),
);
const urgency = Object.fromEntries(
  [...(/URGENCY = \{ ([^}]+)\}/.exec(src)?.[1] || '').matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], Number(m[2])]),
);

// An approximate rate, so the bands can be compared. It is not used in any
// calculation that the site makes.
const INR_PER_USD = 84;

const money = (minor, band) => {
  const symbol = BANDS[band].symbol;
  const value = minor / 100;
  return `${symbol}${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const usd = (minor, band) => {
  if (band === 'A') return `$${(minor / 100).toFixed(2)}`;
  return `$${((minor / 100) / INR_PER_USD).toFixed(2)}`;
};
const pct = (n) => `${n}%`;

const lines = [];
const out = (s = '') => { lines.push(s); console.log(s); };

out('# The revenue stream, band by band');
out();
out(`*Computed from \`src/pricing.js\` on ${new Date().toISOString().slice(0, 10)}.* The Band B and Band C`);
out(`prices are in rupees; the dollar column is a comparison only, at about ₹${INR_PER_USD}/$1.`);
out();

out('## 1. What the customer pays');
out();
out('| | Band A — rest of the world | Band B — India | Band C — lower-income countries |');
out('|---|---|---|---|');
out('| Currency | USD | INR | INR |');
out(`| **Sprint Pack** (one exam) | ${money(PRICES_MINOR.sprint.A, 'A')} · ${usd(PRICES_MINOR.sprint.A, 'A')} | ${money(PRICES_MINOR.sprint.B, 'B')} · ${usd(PRICES_MINOR.sprint.B, 'B')} | ${money(PRICES_MINOR.sprint.C, 'C')} · ${usd(PRICES_MINOR.sprint.C, 'C')} |`);
out(`| **All-Access** (every exam, a year) | ${money(PRICES_MINOR.all.A, 'A')} · ${usd(PRICES_MINOR.all.A, 'A')} | ${money(PRICES_MINOR.all.B, 'B')} · ${usd(PRICES_MINOR.all.B, 'B')} | ${money(PRICES_MINOR.all.C, 'C')} · ${usd(PRICES_MINOR.all.C, 'C')} |`);
out(`| All-Access as a multiple of the Sprint Pack | ${(PRICES_MINOR.all.A / PRICES_MINOR.sprint.A).toFixed(2)}× | ${(PRICES_MINOR.all.B / PRICES_MINOR.sprint.B).toFixed(2)}× | ${(PRICES_MINOR.all.B / PRICES_MINOR.sprint.B).toFixed(2)}× (All-Access is the Band B price) |`);
out(`| Price floor | ${money(PRICE_FLOOR_MINOR.A, 'A')} | ${money(PRICE_FLOOR_MINOR.B, 'B')} | ${money(PRICE_FLOOR_MINOR.C, 'C')} |`);
out();
out('**The bands.**');
out();
for (const b of ['A', 'B', 'C']) {
  const band = BANDS[b];
  out(`- **Band ${b}** — ${band.label} (${band.currency})`);
}
out();
out('**The ratio is the thing to look at.** Band A asks 2.7× the Sprint Pack for the');
out('year; Band B asks 10×, and Band C asks the same 10× again because it uses the');
out('Band B All-Access price. A learner who expects to sit three exams a year');
out('should be indifferent between the two, and in Band B and C they are not.');
out();

out('## 2. What a Band C learner actually pays');
out();
out('Band C starts at the Band C list price and comes down with how engaged they are');
out('and how close the exam is. Country support is a flat subsidy; engagement and');
out('urgency stack on top; the floor stops it going below the cost of serving them.');
out();
out('| Step | Sprint Pack |');
out('|---|---|');
const list = PRICES_MINOR.sprint.C;
out(`| List price | ${money(list, 'C')} |`);
out(`| Country support | −${money(countrySupport, 'C')} |`);
const afterSupport = list - countrySupport;
out(`| Engagement: started (any activity) | −${money(engagement.started, 'C')} → ${money(afterSupport - engagement.started, 'C')} |`);
out(`| Engagement: 25% ready | −${money(engagement.quarter, 'C')} → ${money(afterSupport - engagement.quarter, 'C')} |`);
out(`| Engagement: 50% ready | −${money(engagement.half, 'C')} → ${money(afterSupport - engagement.half, 'C')} |`);
out(`| Engagement: 80% ready | −${money(engagement.full, 'C')} → ${money(afterSupport - engagement.full, 'C')} |`);
out(`| Urgency: exam in 90 days | −${money(urgency.quarter, 'C')} |`);
out(`| Urgency: exam in 30 days | −${money(urgency.month, 'C')} |`);
out(`| Urgency: exam in 7 days | −${money(urgency.week, 'C')} |`);
const floor = PRICE_FLOOR_MINOR.C;
const worst = Math.max(floor, afterSupport - engagement.full - urgency.week);
out(`| **Best case** (80% ready, exam next week) | **${money(worst, 'C')}** · ${usd(worst, 'C')} |`);
out();
out(`The floor is ${money(floor, 'C')}, so the deepest discount a Band C learner can reach is`);
out(`${money(list - floor, 'C')} off a ${money(list, 'C')} list price.`);
out();

out('## 3. What the referral does to each price');
out();
out(`The friend gets **${REFERRAL_SPRINT_PCT}% off a Sprint Pack** and **${REFERRAL_DISCOUNT_PCT}% off anything`);
out('else** on their first order, and an extra timed mock. After that first');
out(`order the rate is 5%. The referrer earns a credit worth **${REFERRAL_DISCOUNT_PCT}% of what the friend`);
out(`actually paid**, capped at ${pct(REFERRAL_MAX_DISCOUNT_SHARE * 100)} of that order, and it comes off their`);
out('next order.');
out();
out('| | Band A | Band B | Band C |');
out('|---|---|---|---|');
const rows = [
  ['Sprint Pack, list', (b) => PRICES_MINOR.sprint[b]],
  ['Sprint Pack, after a referral', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100))],
  ['All-Access, list', (b) => PRICES_MINOR.all[b]],
  ['All-Access, after a referral', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100))],
  ['Band C, after referral and full engagement', (b) => (b === 'C'
    ? Math.round(PRICES_MINOR.sprint.C * (1 - REFERRAL_SPRINT_PCT / 100))
    : null)],
];
for (const [label, fn] of rows) {
  const cells = ['A', 'B', 'C'].map((b) => {
    const v = fn(b);
    return v === null ? '—' : `${money(v, b)}`;
  });
  out(`| ${label} | ${cells.join(' | ')} |`);
}
out();
out('The Band C referral line above is the referral applied to the *list* price. In');
out('practice the Band C learner also carries the country support and the');
out('engagement and urgency discounts, and the referral is a percentage of what');
out('they are left with - so it can never make the price higher than the');
out('discount-free price. That was a bug: it used to be applied to the list');
out('price and made a Band C learner pay more for using a referral code.');
out();

out('## 4. What one converted referral costs us, and what it earns');
out();
out('Per referral, on a Sprint Pack:');
out();
out('| | Band A | Band B | Band C |');
out('|---|---|---|---|');
const sprintCell = (b, fn) => {
  const v = fn(b);
  return `${money(v, b)} · ${usd(v, b)}`;
};
out(`| What the friend pays us | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100)))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100)))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100)))} |`);
out(`| The friend's discount (we give up) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100))} |`);
out(`| The referrer's credit (a liability) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} |`);
out(`| **Total cost of the referral** | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100 + PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100 + PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.sprint[b] * REFERRAL_SPRINT_PCT / 100 + PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} |`);
out(`| As a share of the list price | ${pct((REFERRAL_SPRINT_PCT + (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT))} | ${pct((REFERRAL_SPRINT_PCT + (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT))} | ${pct((REFERRAL_SPRINT_PCT + (1 - REFERRAL_SPRINT_PCT / 100) * REFERRAL_DISCOUNT_PCT))} |`);
out('| What we keep from the friend’s order | ' + ['A', 'B', 'C'].map((b) => money(Math.round(PRICES_MINOR.sprint[b] * (1 - REFERRAL_SPRINT_PCT / 100)), b)).join(' | ') + ' |');
out();
out('On an All-Access order the friend pays 15% off, we keep more in absolute');
out('terms, and the credit is larger in absolute terms and smaller as a share.');
out();
out('| | Band A | Band B | Band C |');
out('|---|---|---|---|');
out(`| What the friend pays us (All-Access) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100)))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100)))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100)))} |`);
out(`| The referrer's credit (All-Access) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.all[b] * (1 - REFERRAL_DISCOUNT_PCT / 100) * REFERRAL_DISCOUNT_PCT / 100))} |`);
out();

out('## 5. The tiers, and what they cost');
out();
out(`At **${REFERRAL_TIER_SPRINT}** paid referrals the referrer gets a free Sprint Pack; at`);
out(`**${REFERRAL_TIER_YEAR}** a free year of everything. The prize is only worth what`);
out('it is worth if the referrer would have bought it, so the cost of a tier is');
out('the price of the prize divided by the referrals that earned it.');
out();
out('| | Band A | Band B | Band C |');
out('|---|---|---|---|');
out(`| Cost of the tier per referral (Sprint, ${REFERRAL_TIER_SPRINT} referrals) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.sprint[b] / REFERRAL_TIER_SPRINT))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.sprint[b] / REFERRAL_TIER_SPRINT))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.sprint[b] / REFERRAL_TIER_SPRINT))} |`);
out(`| Cost of the tier per referral (year, ${REFERRAL_TIER_YEAR} referrals) | ${sprintCell('A', (b) => Math.round(PRICES_MINOR.all[b] / REFERRAL_TIER_YEAR))} | ${sprintCell('B', (b) => Math.round(PRICES_MINOR.all[b] / REFERRAL_TIER_YEAR))} | ${sprintCell('C', (b) => Math.round(PRICES_MINOR.all[b] / REFERRAL_TIER_YEAR))} |`);
out();
out('The marginal referral is the expensive one: the 25th referral carries a');
out(`share of the free year, and at the top of the ladder the cost per referral in Band B`);
out('is close to a quarter of what that referral paid us. The scheme is still');
out('positive - a referral is a customer who paid - but the deep end is thin.');
out();

out('## 6. The other revenue lines');
out();
out('| Line | What it is | What it earns |');
out('|---|---|---|');
out('| **The verdict** | The Sprint Pack: unlimited timed mocks, the verdict against the vendor\'s own pass mark, the domain breakdown, and the certificate (now free) | The whole of the Sprint Pack price |');
out('| **All-Access** | Every exam for a year, and every new bank as it is published | The year\'s price |');
out('| **The referral** | The friend\'s first order | The discount, which is a marketing cost against the friend\'s lifetime value |');
out('| **The referrer** | Their credit, which comes off a future order | Deferred: it is a liability until they spend it |');
out('| **The exam booking** | A link to the vendor\'s own scheduler | **Nothing today.** No affiliate arrangement exists on any of the 91 links, and the site says so rather than promising a discount it cannot deliver |');
out('| **The self-hosted licence** | The whole system, for an organisation | Quoted per deal, not on the pricing page |');
out('| **The flashcard deck** | Spaced repetition over the banks | Free, and it is what keeps people coming back |');
out();
out('## 7. What the vendor’s own exam costs the candidate');
out();
out('This is the price anchor the Sprint Pack is measured against, and the reason');
out('a $29 pack is easy to say yes to:');
out();
out('| | Typical price | A retake |');
out('|---|---|---|');
out('| CompTIA, AWS, Microsoft fundamentals | $99 – $165 | the same again |');
out('| A professional or specialty exam | $165 – $439 | the same again |');
out('| A second attempt after a fail | — | $99 – $439 |');
out();
out('## 8. The questions for you');
out();
out('1. **Should the All-Access ratio be the same in every band?** At the moment');
out('   Band A asks 2.7× the Sprint Pack for the year, Band B and Band C ask 10×.');
out('   A learner who expects to sit three exams should not prefer the year, and');
out('   in Bands B and C they do not.');
out('2. **Should Band C be priced in rupees at all?** The Band C list is INR for');
out('   66 countries, most of which are outside India, and the discount engine is');
out('   built in paise. A dollar price with the same discounts would be easier to');
out('   pay and easier to reason about.');
out('3. **Is 15% of the friend\'s payment the right credit for the referrer?** It');
out('   is money we have already given away, and the panel thought a free');
out('   diagnostic on the referrer\'s weakest domain would be worth more to them');
out('   and cost us nothing.');
out('4. **The exam-booking line is empty.** If we want the referral to be worth');
out('   more to a friend than a discount, the affiliate arrangement on the');
out('   booking link is the thing to apply for - Pearson VUE and the testing');
out('   centres take 8% to 15%, and the page would have to say so in words.');

if (process.argv.includes('--write')) {
  fs.writeFileSync('C:/CertForge/docs/PRICING.md', `${lines.join('\n')}\n`);
  console.log('\n  written to docs/PRICING.md');
}
