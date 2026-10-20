// The price list, the orders and the entitlements.
//
// WHAT IS SOLD
// The lessons, the question banks, the practice draws, the Recall deck and the
// exam simulator are free. The paid layer is the VERDICT: the timed mock, the
// per-domain readiness breakdown and the readiness certificate. That is the
// recommendation in docs/audit/CEO_AND_BUSINESS.md, and it is the only thing
// here a free question bank cannot do.
//
// THREE SKUS
//   sprint     one exam: $29 / 499 rupees
//   all        everything, for a year: $79 / 4,999 rupees
//   licence    the site itself, for a training provider: from $2,400 a year
//
// THREE BANDS
// The band is the currency, not a conversion. Band A pays in US dollars,
// Band B is India, Band C is the low and lower-middle income countries where
// $29 would price the exam out of reach. The card country governs at
// checkout, so a VPN alone does not change the band.
//
// WHAT IS NOT HERE YET
// No payment provider is connected. An order is recorded and an
// administrator grants it, which is a real (manual) checkout rather than a
// broken button. When Stripe or Razorpay is configured, the webhook does the
// same thing the grant button does, and the code below is what both call.

import { all, get, run } from './db.js';

// The price bands. The country list is a data table with a review date,
// because the World Bank re-groups countries and a country that graduates out
// of low income should not keep the poorest-country price for ever.
export const BANDS = {
  A: {
    id: 'A',
    label: 'Rest of the world',
    pays: 'pays',
    currency: 'USD',
    symbol: '$',
  },
  B: {
    id: 'B',
    label: 'India',
    pays: 'pays',
    currency: 'INR',
    symbol: '₹',
  },
  C: {
    id: 'C',
    label: 'Lower-income countries',
    currency: 'INR',
    symbol: '₹',
    pays: 'pay',
  },
};

// Band C: the low- and lower-middle-income countries, as listed by the World
// Bank. Reviewed 2026-10. The list is short on purpose - a country that is
// not on it is Band A, and the cost of that mistake is a price, not a bug.
const BAND_C_COUNTRIES = new Set([
  'AF', 'BF', 'BI', 'BJ', 'BT', 'CD', 'CF', 'CG', 'CI', 'CM', 'CV', 'DJ', 'ER', 'ET',
  'GH', 'GM', 'GN', 'GT', 'GW', 'HT', 'KM', 'LA', 'LR', 'LS', 'MG', 'ML', 'MR', 'MW',
  'MZ', 'NE', 'NP', 'RW', 'SL', 'SO', 'SS', 'SY', 'SZ', 'TD', 'TG', 'TZ', 'UG', 'YE',
  'ZM',
]);

const BAND_B_COUNTRIES = new Set(['IN']);

// The list prices, in the smallest unit of the band's currency. Band A is US
// cents, Bands B and C are paise.
export const PRICES_MINOR = Object.freeze({
  sprint: { A: 2900, B: 49900, C: 39900 },
  all: { A: 7900, B: 499900, C: 499900 },
});

export const PLANS = {
  sprint: {
    id: 'sprint',
    name: 'Sprint Pack',
    unit: 'one exam',
    blurb: 'The timed mock, the readiness verdict and the readiness certificate for one exam.',
    includes: [
      'Unlimited timed mocks, weighted to the exam\'s own domains',
      'The verdict: your score against the vendor\'s own pass mark',
      'Every domain broken down, with the gap to the mark',
      'A printable readiness certificate when you reach the mark',
      'Everything free, for as long as it stays free',
    ],
  },
  all: {
    id: 'all',
    name: 'All-Access',
    unit: 'a year',
    blurb: 'Every exam in the library, for a year. The right price if you are taking more than one certification.',
    includes: [
      'Everything in the Sprint Pack, for every exam',
      'A year of new banks as they are published',
      'Unlimited timed mocks on every exam',
      'A readiness certificate for every exam you pass',
    ],
  },
  licence: {
    id: 'licence',
    name: 'Self-hosted licence',
    unit: 'a year',
    blurb: 'Your own instance of CertForge, with your branding, for a training provider or a team.',
    includes: [
      'From $2,400 a year for up to 50 named users',
      'Or $12 per seat a year, with a 25-seat minimum ($300 a year floor)',
      '$6,000 a year for unlimited seats, your branding and priority support',
      'Your own database, your own domain, your own data',
    ],
  },
};

// The band a country is in.
export function bandForCountry(countryCode) {
  const code = String(countryCode || '').trim().toUpperCase();
  if (!code) return null;
  if (BAND_B_COUNTRIES.has(code)) return 'B';
  if (BAND_C_COUNTRIES.has(code)) return 'C';
  return 'A';
}

// The band for this request. Cloudflare sets the country header on the
// tunnel, so the server usually knows; otherwise the visitor's own choice
// from the pricing page, in a cookie; otherwise Band A.
export function bandForRequest(req) {
  const header = req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || req.headers['x-country-code'];
  const fromHeader = bandForCountry(Array.isArray(header) ? header[0] : header);
  if (fromHeader) return fromHeader;
  const cookie = String(req.headers.cookie || '');
  const m = cookie.match(/(?:^|;\s*)lms_band=([ABC])/i);
  if (m) return m[1].toUpperCase();
  return 'A';
}

// The price of a plan in a band, in the smallest currency unit.
export function priceFor(plan, band) {
  const table = PRICES_MINOR[plan];
  if (!table) return null;
  const id = BANDS[band] ? band : 'A';
  return table[id];
}

// The price as it is written on the page.
export function formatPrice(plan, band) {
  const minor = priceFor(plan, band);
  if (minor == null) return '';
  const b = BANDS[band] || BANDS.A;
  const major = minor / 100;
  // Rupees are written with a thousands separator; dollars are not.
  const shown = b.currency === 'INR'
    ? major.toLocaleString('en-IN', { maximumFractionDigits: 2 })
    : (Number.isInteger(major) ? String(major) : major.toFixed(2));
  return `${b.symbol}${shown}`;
}

// ---- orders ----------------------------------------------------------------

export function createOrder({ userId, plan, examId = null, band = 'A', amountMinor, currency, source = 'manual', externalId = null }) {
  const info = run(
    `INSERT INTO orders(user_id, plan, exam_id, band, amount_minor, currency, status, source, external_id, created_at)
     VALUES(?, ?, ?, ?, ?, ?, 'pending', ?, ?, datetime('now'))`,
    userId, plan, examId, band, amountMinor, currency, source, externalId,
  );
  return Number(info.lastInsertRowid);
}

export function listOrders(userId) {
  return all('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC', userId);
}

export function pendingOrders() {
  return all("SELECT o.*, u.email AS user_email, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id WHERE o.status = 'pending' ORDER BY o.id");
}

export function setOrderStatus(id, status, externalId = null) {
  run(
    "UPDATE orders SET status = ?, external_id = COALESCE(?, external_id), paid_at = CASE WHEN ? = 'paid' THEN datetime('now') ELSE paid_at END WHERE id = ?",
    status, externalId, status, id,
  );
  return get('SELECT * FROM orders WHERE id = ?', id);
}

// ---- entitlements ----------------------------------------------------------

export function grantEntitlement({ userId, scope, examId = null, orderId = null, source = 'manual', externalId = null, days = 365 }) {
  const ends = days ? new Date(Date.now() + days * 86400000).toISOString().slice(0, 19).replace('T', ' ') : null;
  const info = run(
    `INSERT INTO entitlements(user_id, order_id, scope, exam_id, source, external_id, starts_at, ends_at, created_at)
     VALUES(?, ?, ?, ?, ?, ?, datetime('now'), ?, datetime('now'))`,
    userId, orderId, scope, examId, source, externalId, ends,
  );
  return Number(info.lastInsertRowid);
}

// Does this learner hold the entitlement? `scope` is 'exam' (for one exam),
// 'all' (every exam) or 'licence' (a self-hosted install).
export function hasEntitlement(userId, scope, examId = null) {
  if (!userId) return false;
  const rows = all(
    `SELECT scope, exam_id, ends_at FROM entitlements
      WHERE user_id = ? AND (ends_at IS NULL OR ends_at > datetime('now'))`,
    userId,
  );
  return rows.some((r) => {
    if (r.scope === 'all' || r.scope === 'licence') return true;
    if (r.scope !== 'exam') return false;
    return !examId || r.exam_id === examId;
  });
}

// The entitlements a learner holds, for the account page.
export function listEntitlements(userId) {
  return all(
    `SELECT e.*, o.plan FROM entitlements e LEFT JOIN orders o ON o.id = e.order_id
      WHERE e.user_id = ? AND (e.ends_at IS NULL OR e.ends_at > datetime('now')) ORDER BY e.id DESC`,
    userId,
  );
}
