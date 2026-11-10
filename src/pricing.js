// The price list, the orders and the entitlements.
//
// WHAT IS SOLD
// The lessons, the first 20% of every question bank and case-study set, the
// practice draws from that share, the Recall deck and the drill are free.
// The paid layer is DEPTH and the VERDICT: the whole bank, every case study,
// unlimited timed mocks, the per-domain readiness breakdown and the printable
// readiness certificate. That is the metered model set on 2026-10-25; every
// surface repeats it through entitledForExam() and examFreeIds() so the pages
// cannot drift apart.
//
// IMPLEMENTATION OF THE CURRENT LIST PRICES (2026-11-10)
//   sprint     one exam: $9.14 international / ₹499 India / ₹399 lower-income
//   all        everything, for a year: $60 international / ₹3,000 India / ₹2,500 lower-income
//   licence    reduced to a per-seat price equal to the Sprint Pack, with volume
//              discounts by seat count: 1-10 at list, 11-25 at 10% off, 26-50 at
//              15% off, 51-200 at 20% off, 200+ by quote.
//
// THREE BANDS
// The band is the currency, not a conversion. Band A pays in US dollars,
// Band B is India, Band C is the low and lower-middle income countries where
// an international price would put the exam out of reach. The card country governs at
// checkout, so a VPN alone does not change the band.
//
// STUDENT DISCOUNT
// Verified students get a percentage off the Sprint Pack and All-Access:
// Band A gets a random 25-50% drawn once at verification and kept forever;
// Band B and Band C get a fixed 10%. Verification is an EDU-domain email check
// on the account email (no third party, no upload).
//
// WHAT IS NOT HERE YET
// No payment provider is connected. An order is recorded and an
// administrator grants it, which is a real (manual) checkout rather than a
// broken button. When Stripe or Razorpay is configured, the webhook does the
// same thing the grant button does, and the code below is what both call.

import { all, get, logEvent, run, tx } from './db.js';
import {
  consumeReservedReferralCredits, grantReferralCredit, recordDiscountApplication,
  recordReferralCodeUse, releaseReferralCreditsForOrder, reserveReferralCredit,
} from './queries.js';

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
//
// Kenya and Nigeria are on it because the payments note names them as the
// two markets where a card-first provider leaves a learner unable to pay at
// all. They are the reason Band C exists.
const BAND_C_COUNTRIES = new Set([
  'AF', 'BF', 'BI', 'BJ', 'BW', 'BT', 'CD', 'CF', 'CG', 'CI', 'CM', 'CV', 'DJ', 'ER', 'ET',
  'FJ', 'GH', 'GM', 'GN', 'GT', 'GW', 'GY', 'HT', 'KE', 'KM', 'KH', 'LA', 'LR', 'LS', 'LY',
  'MG', 'MH', 'ML', 'MN', 'MR', 'MW', 'MZ', 'NE', 'NG', 'NI', 'NP', 'NR', 'PG', 'PW', 'RW',
  'SB', 'SD', 'SL', 'SO', 'SR', 'SS', 'SV', 'SY', 'SZ', 'TD', 'TG', 'TL', 'TO', 'TV', 'TZ',
  'UG', 'VU', 'WS', 'YE', 'ZM', 'ZW',
]);

const BAND_B_COUNTRIES = new Set(['IN']);

// The list prices, in the smallest unit of the band's currency. Band A is US
// cents, Bands B and C are paise.
export const PRICES_MINOR = Object.freeze({
  sprint: { A: 914, B: 49900, C: 39900 },
  all: { A: 6000, B: 300000, C: 250000 },
});

export const PLANS = {
  sprint: {
    id: 'sprint',
    name: 'Sprint Pack',
    unit: 'one exam',
    blurb: 'The timed mock, the readiness verdict and the printable readiness certificate for one exam.',
    includes: [
      'Unlimited timed mocks, weighted to the exam\'s own domains',
      'The verdict: your score against the vendor\'s own pass mark',
      'Every domain broken down, with the gap to the mark',
      'The whole question bank and every case study for this exam',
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
      'A printable readiness certificate for every exam you pass',
    ],
  },
  licence: {
    id: 'licence',
    name: 'Self-hosted licence',
    unit: 'a year',
    blurb: 'Your own instance of CertForge, with your branding, for a training provider or a team. Per-seat price equals one Sprint Pack per seat, with a discount based on how many seats you buy.',
    includes: [
      'Per-seat price = Sprint Pack price in your band: $9.14 / ₹499 / ₹399 per seat per year',
      '1-10 seats at list',
      '11-25 seats at 10% off per seat',
      '26-50 seats at 15% off per seat',
      '51-200 seats at 20% off per seat',
      '200+ seats by quote — for training providers at scale',
      'Your own database, your own domain, your own data',
      'Branding and priority support on request',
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

// The band for this request, and how it was worked out.
//
// The order matters. A band the visitor chose themselves comes first, because
// they may be somewhere else, behind a proxy, or simply reading for someone
// in another country. After that the country header the edge sends. After
// that the browser's own language preference, which is the only signal there
// is when the site is running without an edge in front of it. And after that
// the default.
//
// The source matters too: the page has to say how it decided, and it must not
// claim to know where the visitor is when it only guessed.
export function bandForRequest(req) {
  const cookie = String(req.headers.cookie || '');
  const chosen = cookie.match(/(?:^|;\s*)lms_band=([ABC])/i);
  if (chosen) {
    // A band that came from the automatic lookup is marked, so the page says
    // "detected" instead of "chosen": the visitor never asked for it, and
    // claiming they did is the wrong kind of honest.
    const auto = /(?:^|;\s*)lms_region=auto\b/i.test(cookie);
    return { band: chosen[1].toUpperCase(), source: auto ? 'auto' : 'choice' };
  }

  const header = req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || req.headers['x-country-code'];
  const fromHeader = bandForCountry(Array.isArray(header) ? header[0] : header);
  if (fromHeader) return { band: fromHeader, source: 'country' };

  const fromLanguage = bandForLanguage(req.headers['accept-language']);
  if (fromLanguage) return { band: fromLanguage, source: 'language' };

  return { band: 'A', source: 'default' };
}

// The browser's language preference, as a last signal before the default.
//
// It is a weak signal and it is treated as one: a browser set to en-IN is
// read as India, and a browser set to en-US is read as the rest of the world.
// It only decides the band, never the price within it.
const LANGUAGE_BANDS = [
  { match: /(^|,)\s*en-IN\b/i, band: 'B' },
  { match: /(^|,)\s*(hi|bn|ta|te|mr|gu|kn|ml|pa|ur)(-|$|,)/i, band: 'B' },
  { match: /(^|,)\s*en-(IN|BD|PK|NP|LK)(-|,|$)/i, band: 'C' },
  { match: /(^|,)\s*(bn|si|ne|my|km|lo)(-|$|,)/i, band: 'C' },
];

export function bandForLanguage(header) {
  const value = Array.isArray(header) ? header.join(',') : String(header || '');
  if (!value) return null;
  for (const rule of LANGUAGE_BANDS) {
    if (rule.match.test(value)) return rule.band;
  }
  return null;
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

// The Band C discount engine.
//
// A Band C learner pays a base price minus a discount worked out from two
// honest signals: how far through the course they are, and how soon they sit
// the exam. The design is in docs/HOSTING_AND_PAYMENTS.md; the numbers
// there are in rupees, and this is the code that implements them.
//
// It only ever moves in one direction, and it is capped: the price never
// falls below the floor, which is the payment fee plus a margin.

const COUNTRY_SUPPORT_MINOR = 9000;   // Rs 90
const ENGAGEMENT = { full: 3500, half: 2500, quarter: 1500, started: 800 };
const URGENCY = { week: 2500, month: 1800, quarter: 1000 };
// The floor: below this the payment fee eats the sale.
export const PRICE_FLOOR_MINOR = Object.freeze({ A: 100, B: 5000, C: 5000 });

// The learner's readiness, which is the same figure the Insights ring shows:
// how far through the course they are, and their best quiz score.
function learnerReadiness(userId, examId) {
  const course = get(
    'SELECT id FROM courses WHERE exam_id = ? AND published = 1 ORDER BY id LIMIT 1', examId);
  if (!course) return { readiness: 0, bestQuiz: 0, started: false };
  const rows = all(
    `SELECT l.id AS lesson_id, lp.completed,
            (SELECT MAX(score * 100.0 / NULLIF(total, 0)) FROM quiz_attempts qa WHERE qa.lesson_id = l.id) AS best
       FROM lessons l JOIN modules m ON m.id = l.module_id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
      WHERE m.course_id = ?`, userId, course.id);
  let sum = 0;
  let n = 0;
  for (const r of rows) {
    const read = r.completed ? 50 : 0;
    const quiz = r.best == null ? 0 : r.best * 0.5;
    sum += read + quiz;
    n += 1;
  }
  const readiness = n ? Math.round(sum / n) : 0;
  const best = get(
    'SELECT MAX(score * 100.0 / NULLIF(total, 0)) AS pct FROM quiz_attempts WHERE user_id = ?', userId);
  const started = get(
    `SELECT (SELECT COUNT(*) FROM lesson_progress WHERE user_id = ?) +
            (SELECT COUNT(*) FROM quiz_attempts WHERE user_id = ?) AS n`, userId, userId);
  return {
    readiness,
    bestQuiz: Math.round(best?.pct || 0),
    started: (started?.n || 0) > 0,
  };
}

// The discount for one learner, broken down so the page can show where it
// came from. Band A and Band B get no discount: the design is a Band C rule.
export function bandCDiscount(userId, examId) {
  if (!userId || !examId) return { total: 0, parts: [] };
  const { readiness, bestQuiz, started } = learnerReadiness(userId, examId);

  const parts = [{ label: 'Country support', minor: COUNTRY_SUPPORT_MINOR }];

  let engagement = 0;
  let engagementLabel = 'Browsing only';
  if (readiness >= 80 && bestQuiz >= 80) { engagement = ENGAGEMENT.full; engagementLabel = '80%+ ready, 80%+ on the quizzes'; }
  else if (readiness >= 50) { engagement = ENGAGEMENT.half; engagementLabel = 'Halfway through'; }
  else if (readiness >= 25) { engagement = ENGAGEMENT.quarter; engagementLabel = 'Getting started'; }
  else if (started) { engagement = ENGAGEMENT.started; engagementLabel = 'Started'; }
  if (engagement) parts.push({ label: `Engagement - ${engagementLabel}`, minor: engagement });

  // Urgency only counts once they have started: somebody sitting the exam in
  // three days who has opened nothing is a panic purchase.
  let urgency = 0;
  if (engagement >= ENGAGEMENT.started) {
    const prefs = get('SELECT exam_date FROM user_prefs WHERE user_id = ?', userId);
    if (prefs?.exam_date) {
      const date = new Date(`${prefs.exam_date}T00:00:00`);
      if (!Number.isNaN(date.getTime())) {
        const days = Math.ceil((date.getTime() - Date.now()) / 86400000);
        if (days <= 7) urgency = URGENCY.week;
        else if (days <= 30) urgency = URGENCY.month;
        else if (days <= 90) urgency = URGENCY.quarter;
        if (urgency) parts.push({ label: 'Urgency - the exam is close', minor: urgency });
      }
    }
  }

  const total = parts.reduce((a, x) => a + x.minor, 0);
  return { total, parts };
}

// The price a Band C learner actually pays, with the floor applied.
export function bandCPrice(userId, examId, listMinor) {
  const { total, parts } = bandCDiscount(userId, examId);
  const floor = PRICE_FLOOR_MINOR.C;
  const discount = Math.min(total, Math.max(0, listMinor - floor));
  return { listMinor, discount, finalMinor: listMinor - discount, parts };
}

// ---- orders ----------------------------------------------------------------

// An order and the referral credits it holds are written in one transaction.
// Two separate writes would leave a hole in either direction: a credit
// reserved by an order that never got written is stuck for ever, and an order
// written without its reservations charges a price nothing backs.
//
// `referralCode` is the attribution column, not `external_id` - `external_id`
// belongs to the payment provider. `discountMinor` / `discount_percent` are
// what the learner was actually quoted, stored on the order because the
// first-purchase rate is only recorded when this order is PAID, and the
// settlement has to remember what was charged.
export function createOrder({
  userId, plan, examId = null, band = 'A', amountMinor, currency, source = 'manual',
  externalId = null, referralCode = null, discountMinor = 0, discountPercent = 0,
  discountKind = null,
  reserveCreditIds = [],
}) {
  return tx(() => {
    const info = run(
      `INSERT INTO orders(user_id, plan, exam_id, band, amount_minor, currency, status, source, external_id,
                          referral_code, discount_minor, discount_percent, discount_kind, created_at)
       VALUES(?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, datetime('now'))`,
      userId, plan, examId, band, amountMinor, currency, source, externalId,
      referralCode, Math.max(0, Math.round(discountMinor)), Math.max(0, Math.round(discountPercent)),
      discountKind,
    );
    const orderId = Number(info.lastInsertRowid);
    for (const creditId of reserveCreditIds) {
      // A credit that went away between the quote and this write must not be
      // silently dropped: the order is priced for a discount nothing backs.
      // Throwing rolls the whole transaction back, so no half-priced order
      // is left behind.
      if (!reserveReferralCredit(creditId, orderId)) {
        throw new Error(`referral credit ${creditId} could not be reserved`);
      }
    }
    logOrderEvent(orderId, 'created', { plan, examId, band, amount: amountMinor, source });
    return orderId;
  });
}

export function listOrders(userId) {
  return all('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC', userId);
}

export function pendingOrders() {
  return all("SELECT o.*, u.email AS user_email, u.name AS user_name FROM orders o JOIN users u ON u.id = o.user_id WHERE o.status = 'pending' ORDER BY o.id");
}

// One ledger row per transition. Append-only: history is never edited, so a
// disputed order can always be reconstructed from the rows.
export function logOrderEvent(orderId, type, meta = {}) {
  run(
    `INSERT INTO order_events(order_id, type, meta, created_at)
     VALUES(?, ?, ?, datetime('now'))`,
    orderId, String(type).slice(0, 60), JSON.stringify(meta ?? {}),
  );
}

export function orderEvents(orderId) {
  return all('SELECT * FROM order_events WHERE order_id = ? ORDER BY id', orderId);
}

// Refund a paid order: mark it refunded and pull the entitlement back, in one
// transaction. The order row keeps its price history; the entitlement that
// came with it goes, because a refunded order that still unlocks content is
// the theft path in reverse. Reserved-but-unspent credits are already
// released by setOrderStatusInTx; credits the order consumed at payment are
// spent history and stay spent (that is what the audit trail is for).
export function refundOrder(orderId) {
  return tx(() => {
    const order = get('SELECT * FROM orders WHERE id = ?', orderId);
    if (!order || order.status !== 'paid') return null;
    run('DELETE FROM entitlements WHERE order_id = ?', orderId);
    setOrderStatusInTx(orderId, 'refunded');
    return get('SELECT * FROM orders WHERE id = ?', orderId);
  });
}

// An order that is never paid expires, so an abandoned checkout cannot hold
// reserved referral credits (or the one-time discount marker) for ever. Seven
// days: the manual grant flow confirms "usually the same day", and a learner
// who can only pay later has time. Expiring goes through setOrderStatusInTx,
// which releases the order's reserved credits, so nothing the learner earned
// is lost — only the stale order disappears.
export const PENDING_ORDER_DAYS = 7;

export function expirePendingOrders(days = PENDING_ORDER_DAYS) {
  const stale = all(
    `SELECT id FROM orders WHERE status = 'pending'
       AND created_at <= datetime('now', ?)` ,
    `-${days} days`,
  );
  let expired = 0;
  for (const { id } of stale) {
    setOrderStatusInTx(id, 'expired');
    expired += 1;
  }
  return expired;
}

export function setOrderStatus(id, status, externalId = null) {
  return tx(() => setOrderStatusInTx(id, status, externalId));
}

function setOrderStatusInTx(id, status, externalId = null) {
  run(
    "UPDATE orders SET status = ?, external_id = COALESCE(?, external_id), paid_at = CASE WHEN ? = 'paid' THEN datetime('now') ELSE paid_at END WHERE id = ?",
    status, externalId, status, id,
  );
  const order = get('SELECT * FROM orders WHERE id = ?', id);
  // A credit this order was holding belongs to the learner again the moment
  // the order stops being payable. Without this, cancelling an order left the
  // credit reserved for ever: neither spent nor spendable, which is the one
  // outcome worse than spending it too early.
  if (order && status !== 'paid' && status !== 'pending') releaseReferralCreditsForOrder(id);
  if (order) logOrderEvent(id, status, { plan: order.plan, amount: order.amount_minor });
  if (order && status === 'paid') {
    // Every settlement path (admin grant, webhook, PayPal capture) lands
    // here, so the paid event is recorded exactly once per order — inside
    // the same transaction as the status change it describes.
    logEvent(order.user_id, 'order_paid', {
      orderId: id, plan: order.plan, examId: order.exam_id, band: order.band, amount: order.amount_minor,
    });
  }
  return order;
}

// ---- settling an order ------------------------------------------------------
//
// An order is settled when it is paid. Everything that a referral promises is
// triggered here and nowhere else, so an order that was created and never
// paid gives nothing away.
//
// The referral is two-sided:
//   - the friend gets 15% off the order they just paid for, which was
//     already applied when the order was created, and one extra mock;
//   - the person who shared the link gets a credit worth 15% of that order
//     towards their next one, and a free Sprint Pack at ten paid referrals
//     and a free year at twenty-five.
//
// The caps are the scheme's cost control: a referral discount never exceeds
// the price, a code has a ceiling on how many times it can be converted, and
// one code cannot be used twice by the same learner for the same exam.
export const REFERRAL_DISCOUNT_PCT = 15;
// The Sprint Pack is the impulse purchase; the 20% rate is kept as a share of
// the price, whatever the list price happens to be.

export const REFERRAL_SPRINT_PCT = 20;
export const REFERRAL_MAX_DISCOUNT_SHARE = 0.30;
export const REFERRAL_MAX_CONVERSIONS = 500;
export const REFERRAL_TIER_SPRINT = 10;
export const REFERRAL_TIER_YEAR = 25;

// Fulfil a paid order, ONCE.
//
// This is the single settlement path. The admin grant button, a payment
// provider's webhook and a refund reversal all call it, and it does the same
// things in the same order every time.
//
// It is idempotent by construction rather than by a check that races: the
// status test and the writes happen inside one BEGIN IMMEDIATE transaction,
// so a double-clicked admin button, a webhook delivered twice, and an admin
// grant racing the provider's own webhook all converge on exactly one
// entitlement, one recorded discount and one set of referral rewards. What
// it replaced - setOrderStatus() followed by an unconditional
// grantEntitlement() in the route - settled an already-paid order as a
// no-op and then granted a SECOND entitlement anyway on the second click.
//
// `event` is the provider's own record, kept for reconciliation:
//   provider           'admin' | 'stripe' | 'razorpay'
//   providerPaymentId  the provider's payment id
//   providerSessionId  the checkout session the payment came from
//   providerEventId    the webhook event id, so a redelivered event is
//                      recognisable as the same one
export function fulfillOrder(orderId, event = {}) {
  return tx(() => fulfillOrderInTx(orderId, event));
}

function fulfillOrderInTx(orderId, event = {}) {
  const order = get('SELECT * FROM orders WHERE id = ?', orderId);
  if (!order) return null;
  if (order.status === 'paid') return { order, referral: null, alreadyPaid: true };

  setOrderStatusInTx(orderId, 'paid');
  if (event.provider || event.providerPaymentId || event.providerSessionId || event.providerEventId) {
    run(
      `UPDATE orders
          SET provider = COALESCE(?, provider),
              provider_payment_id = COALESCE(?, provider_payment_id),
              provider_session_id = COALESCE(?, provider_session_id),
              provider_event_id = COALESCE(?, provider_event_id)
        WHERE id = ?`,
      event.provider ?? null, event.providerPaymentId ?? null,
      event.providerSessionId ?? null, event.providerEventId ?? null, orderId,
    );
  }

  // What the referral actually cost is spent here, at payment, and not a
  // moment earlier. An order that was created and never paid RELEASED its
  // credits; one that is paid spends exactly the credits it reserved, and
  // cannot spend somebody else's.
  consumeReservedReferralCredits(orderId);

  // The one-time first-purchase rate, recorded against money that was
  // actually taken. Recording it at order creation let an abandoned order
  // spend the learner's one-time discount.
  if ((order.discount_minor || 0) > 0) {
    recordDiscountApplication(
      order.user_id, order.exam_id || order.plan, order.band, order.discount_minor,
      order.discount_kind === 'student' ? 'student' : 'referral',
    );
  }

  // The entitlement the learner bought, granted in the SAME transaction that
  // marked the order paid. Split across two statements - as the admin route
  // did it - an order could be paid and ungranted, or paid and granted twice.
  grantEntitlement({
    userId: order.user_id,
    orderId: order.id,
    scope: order.plan === 'all' ? 'all' : order.plan === 'licence' ? 'licence' : 'exam',
    examId: order.plan === 'all' || order.plan === 'licence' ? null : order.exam_id,
    source: event.provider || 'manual',
    externalId: `order:${order.id}`,
    days: order.plan === 'sprint' ? null : 365,
  });

  const result = { order: get('SELECT * FROM orders WHERE id = ?', orderId), referral: null, alreadyPaid: false };

  // The referral rewards. `referral_code` is the attribution column since
  // 2026-10-28; orders written before that carry the code in `external_id`,
  // which is read as a fallback so an old order still pays out.
  const legacyRef = String(order.external_id || '');
  const code = String(order.referral_code
    || (legacyRef.startsWith('ref:') ? legacyRef.slice(4) : '')).trim().toUpperCase();
  if (!code) return result;

  const codeRow = get('SELECT * FROM referral_codes WHERE code = ?', code);
  if (!codeRow) return result;
  // A code past its conversion ceiling is not a referral any more.
  if ((codeRow.usage_count || 0) >= REFERRAL_MAX_CONVERSIONS) return result;
  // A learner cannot use their own code.
  if (codeRow.user_id === order.user_id) return result;

  recordReferralCodeUse(code, order.user_id);

  // The friend: one extra mock on the exam they bought.
  if (order.exam_id) {
    grantReferralCredit({
      userId: order.user_id, kind: 'mock', examId: order.exam_id, sourceCode: code, orderId: order.id,
    });
  }

  // The referrer: a credit worth a share of the order they brought us.
  const creditMinor = Math.min(
    Math.round((order.amount_minor * REFERRAL_DISCOUNT_PCT) / 100),
    Math.round(order.amount_minor * REFERRAL_MAX_DISCOUNT_SHARE),
  );
  if (creditMinor > 0) {
    grantReferralCredit({
      userId: codeRow.user_id, kind: 'discount', examId: order.exam_id, minor: creditMinor, sourceCode: code, orderId: order.id,
    });
  }

  // The tiers, counted from paid orders only.
  const paidReferrals = get(
    `SELECT COUNT(*) n FROM orders
      WHERE status = 'paid' AND (referral_code = ? OR external_id = ?)`,
    code, `ref:${code}`,
  ).n;
  if (paidReferrals === REFERRAL_TIER_SPRINT) {
    // A free Sprint Pack is for one exam, so the entitlement has to name it.
    // An entitlement with no exam matches nothing (hasEntitlement compares
    // the exam id), so the tier would have been written and never honoured.
    const examForReward = get(
      `SELECT exam_id FROM practice_attempts WHERE user_id = ? AND exam_id IS NOT NULL ORDER BY id DESC LIMIT 1`,
      codeRow.user_id,
    )?.exam_id
      || get(
        `SELECT c.exam_id FROM enrollments e JOIN courses c ON c.id = e.course_id
          WHERE e.user_id = ? AND c.exam_id IS NOT NULL ORDER BY e.id LIMIT 1`,
        codeRow.user_id,
      )?.exam_id
      || null;
    if (examForReward) {
      grantEntitlement({
        userId: codeRow.user_id, scope: 'exam', examId: examForReward, orderId: order.id, source: 'referral', externalId: code, days: null,
      });
    } else {
      // Nobody to give it to yet: a year of everything instead, so the
      // reward is never silently swallowed.
      grantEntitlement({
        userId: codeRow.user_id, scope: 'all', orderId: order.id, source: 'referral', externalId: code, days: 365,
      });
    }
  } else if (paidReferrals === REFERRAL_TIER_YEAR) {
    grantEntitlement({
      userId: codeRow.user_id, scope: 'all', orderId: order.id, source: 'referral', externalId: code, days: 365,
    });
  }

  result.referral = { code, creditMinor, paidReferrals };
  return result;
}

// Kept as the settlement primitive: same behaviour, same return shape.
export function settleOrder(orderId, event = {}) {
  const result = fulfillOrder(orderId, event);
  return result ? { order: result.order, referral: result.referral } : null;
}

// ---- entitlements ----------------------------------------------------------

// Give a learner what they paid for.
//
// Idempotent for a given order: the same order cannot grant the same learner
// twice. That guard is what makes a double-clicked admin button and a
// twice-delivered webhook safe even if some future caller skips
// fulfillOrder(), which already guarantees it inside the transaction.
export function grantEntitlement({ userId, scope, examId = null, orderId = null, source = 'manual', externalId = null, days = 365 }) {
  if (orderId != null) {
    const existing = get(
      'SELECT id FROM entitlements WHERE order_id = ? AND user_id = ? LIMIT 1',
      orderId, userId,
    );
    if (existing) return Number(existing.id);
  }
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
    if (scope === 'licence') return r.scope === 'licence';
    if (r.scope === 'all' || r.scope === 'licence') return true;
    if (scope === 'all') return false;
    if (r.scope !== 'exam') return false;
    return !examId || r.exam_id === examId;
  });
}

// The one question the content gates ask: does this learner reach the whole
// bank for this exam? True for the exam's own Sprint Pack, All-Access and a
// self-hosted licence; false for the free tier. Every metered surface uses
// this one function so the tier cannot drift between pages.
export function entitledForExam(userId, examId) {
  return hasEntitlement(userId, 'exam', examId) || hasEntitlement(userId, 'all', examId) || hasEntitlement(userId, 'licence');
}

// The entitlements a learner holds, for the account page.
export function listEntitlements(userId) {
  return all(
    `SELECT e.*, o.plan FROM entitlements e LEFT JOIN orders o ON o.id = e.order_id
      WHERE e.user_id = ? AND (e.ends_at IS NULL OR e.ends_at > datetime('now')) ORDER BY e.id DESC`,
    userId,
  );
}
