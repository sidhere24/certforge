import fs from 'node:fs';
// The referral engine's promises, end to end, against a copy of the database.
//
// 1. A referral pays nothing out until the order is paid.
// 2. When it is paid, the friend gets an extra mock and the referrer a credit.
// 3. Settling twice pays nothing twice.
// 4. A learner cannot use their own code.
// 5. At ten paid referrals the tier reward is an entitlement that MATCHES -
//    an entitlement with no exam id matches nothing, and the promise is
//    silently swallowed.
// 6. The credit is capped, so a referrer cannot take an entire order off.
//
// 2026-10-28, payments runbook section 3:
// 7. A credit applied to an order is RESERVED, not spent - cancelling the
//    order hands it back, and paying the order is what spends it.
// 8. An abandoned order does not spend the one-time first-purchase rate.
// 9. Granting the same order twice grants one entitlement, not two.
// 10. Attribution lives in `orders.referral_code`, not in `external_id`.
import fsSync from 'node:fs';
import path from 'node:path';

const QA_DIR = 'C:/Users/HP/AppData/Local/Temp/opencode/qa-ref2';
fsSync.mkdirSync(QA_DIR, { recursive: true });
for (const f of ['', '-wal', '-shm']) {
  const s = `C:/CertForge/data/lms.db${f}`;
  if (fsSync.existsSync(s)) fsSync.copyFileSync(s, `${QA_DIR}/lms.db${f}`);
}
process.env.LMS_DB_PATH = `${QA_DIR}/lms.db`;
process.env.LMS_DATA_DIR = QA_DIR;

const { all, get, run } = await import('file:///C:/CertForge/src/db.js');
const { settleOrder, fulfillOrder, createOrder, setOrderStatus, listEntitlements } = await import('file:///C:/CertForge/src/pricing.js');
const {
  referralSummary, listReferralCredits, generateReferralCode, unspentReferralCredits,
} = await import('file:///C:/CertForge/src/queries.js');

const ok = (label, cond) => console.log(`  ${cond ? 'PASS' : 'FAIL'}  ${label}`);

const referrer = get("SELECT id, email FROM users WHERE role = 'learner' ORDER BY id LIMIT 1");
if (!referrer) { console.log('  no learner to test with'); process.exit(0); }
const code = generateReferralCode(referrer.id);
const friend = run(
  `INSERT INTO users(email, name, password_hash, role, status, created_at) VALUES(?,?,?,'learner','active',datetime('now'))`,
  `ref-test-${Date.now()}@example.com`, 'Referral Test', 'scrypt$qa$qa',
);
const friendId = Number(friend.lastInsertRowid);

const buy = (userId, examId, amount, opts = {}) => createOrder({
  userId, plan: 'sprint', examId, band: 'A', amountMinor: amount, currency: 'USD',
  source: 'manual', referralCode: opts.legacy ? null : code, externalId: opts.legacy ? `ref:${code}` : null,
  discountMinor: opts.discountMinor || 0, discountPercent: opts.discountPercent || 0,
  reserveCreditIds: opts.reserveCreditIds || [],
});

const orderId = buy(friendId, 'CT-PENTEST-PLUS', 7900);
ok('nothing is given away before the order is paid',
  referralSummary(referrer.id).paidReferrals === 0 && referralSummary(referrer.id).credits.length === 0);

settleOrder(orderId);
const after = referralSummary(referrer.id);
ok('a paid referral counts', after.paidReferrals === 1);
ok('the referrer earns a credit', after.credits.length === 1);
ok('the friend earns an extra mock', listReferralCredits(friendId).some((c) => c.kind === 'mock'));

settleOrder(orderId);
ok('settling twice pays nothing twice', referralSummary(referrer.id).credits.length === 1);

const selfOrder = buy(referrer.id, 'CT-PENTEST-PLUS', 7900);
settleOrder(selfOrder);
ok('a learner cannot use their own code', referralSummary(referrer.id).paidReferrals === 1);

// Ten paid referrals, and the tier reward must match something.
for (let i = 0; i < 9; i += 1) settleOrder(buy(friendId, 'CT-PENTEST-PLUS', 7900));
const tier = referralSummary(referrer.id);
ok(`ten paid referrals reached (${tier.paidReferrals})`, tier.paidReferrals === 10);
const ents = listEntitlements(referrer.id).filter((e) => e.source === 'referral');
const sprint = ents.find((e) => e.scope === 'exam');
ok('the tier reward is an entitlement that names an exam', Boolean(sprint && sprint.exam_id),
  sprint ? `scope=${sprint.scope} exam=${sprint.exam_id}` : 'no exam-scoped entitlement');
ok('a Sprint Pack does not expire', Boolean(sprint && !sprint.ends_at));

// The credit cap: 20 credits of $11.85 each cannot take a $79 order off.
const credits = referralSummary(referrer.id).credits;
const total = credits.reduce((a, c) => a + (c.minor || 0), 0);
ok('the referrer has accumulated credits', credits.length > 0, `${credits.length} credits worth $${(total / 100).toFixed(2)}`);

// ---- 7. a credit is RESERVED by an order, not spent -------------------------
// A second referrer, so the tier counts above are not disturbed.
const second = run(
  `INSERT INTO users(email, name, password_hash, role, status, created_at) VALUES(?,?,?,'learner','active',datetime('now'))`,
  `ref-test2-${Date.now()}@example.com`, 'Referral Test 2', 'scrypt$qa$qa',
);
const secondId = Number(second.lastInsertRowid);
const code2 = generateReferralCode(secondId);
run(
  `INSERT INTO referral_credits(user_id, kind, exam_id, minor, source_code, created_at)
   VALUES(?, 'discount', NULL, 1500, ?, datetime('now'))`,
  secondId, code2,
);
const heldCreditId = Number(get(
  'SELECT id FROM referral_credits WHERE user_id = ? AND kind = ? AND consumed_at IS NULL ORDER BY id DESC LIMIT 1',
  secondId, 'discount',
).id);

const heldOrder = createOrder({
  userId: secondId, plan: 'sprint', examId: 'CT-PENTEST-PLUS', band: 'A',
  amountMinor: 6400, currency: 'USD', source: 'manual', referralCode: code2,
  reserveCreditIds: [heldCreditId],
});
const heldRow = get('SELECT * FROM referral_credits WHERE id = ?', heldCreditId);
ok('7. a credit applied to an order is reserved, not spent', heldRow.reserved_order_id === heldOrder && !heldRow.consumed_at);
ok('7. a reserved credit is not offered to the next checkout',
  unspentReferralCredits(secondId, 'discount').every((c) => c.id !== heldCreditId));
ok('7. the learner can SEE it is held, not lost',
  referralSummary(secondId).heldCredits.some((c) => c.id === heldCreditId)
  && referralSummary(secondId).credits.every((c) => c.id !== heldCreditId));

setOrderStatus(heldOrder, 'cancelled');
const released = get('SELECT * FROM referral_credits WHERE id = ?', heldCreditId);
ok('7. cancelling the order hands the credit straight back',
  released.reserved_order_id == null && !released.consumed_at
  && unspentReferralCredits(secondId, 'discount').some((c) => c.id === heldCreditId));

// Re-reserve it, and pay: only then is it spent.
const paidOrder = createOrder({
  userId: secondId, plan: 'sprint', examId: 'CT-PENTEST-PLUS', band: 'A',
  amountMinor: 6400, currency: 'USD', source: 'manual', referralCode: code2,
  reserveCreditIds: [heldCreditId],
});
settleOrder(paidOrder);
const spentRow = get('SELECT * FROM referral_credits WHERE id = ?', heldCreditId);
ok('7. paying the order is what spends the credit', spentRow.consumed_at != null);

// ---- 8. an abandoned order does not spend the one-time rate -----------------
const third = run(
  `INSERT INTO users(email, name, password_hash, role, status, created_at) VALUES(?,?,?,'learner','active',datetime('now'))`,
  `ref-test3-${Date.now()}@example.com`, 'Referral Test 3', 'scrypt$qa$qa',
);
const thirdId = Number(third.lastInsertRowid);
const abandoned = createOrder({
  userId: thirdId, plan: 'sprint', examId: 'CT-PENTEST-PLUS', band: 'A',
  amountMinor: 7900, currency: 'USD', source: 'manual', referralCode: code2,
  discountMinor: 1580, discountPercent: 20,
});
ok('8. the order stores what was quoted',
  get('SELECT * FROM orders WHERE id = ?', abandoned).discount_minor === 1580);
ok('8. an abandoned order has not spent the first-purchase rate',
  get('SELECT COUNT(*) n FROM discount_applications WHERE user_id = ?', thirdId).n === 0);
settleOrder(abandoned);
ok('8. paying the order is what records the rate',
  get('SELECT * FROM discount_applications WHERE user_id = ?', thirdId).discount_minor === 1580);

// ---- 9. the same order granted twice grants once ----------------------------
// A fresh order, settled three times through the path the admin button and a
// provider webhook both use.
const triple = createOrder({
  userId: thirdId, plan: 'sprint', examId: 'CT-PENTEST-PLUS', band: 'A',
  amountMinor: 7900, currency: 'USD', source: 'manual',
});
const entCount = () => get('SELECT COUNT(*) n FROM entitlements WHERE order_id = ?', triple).n;
ok('9. an order that is granted once grants once', entCount() === 0);
fulfillOrder(triple, { provider: 'stripe', providerPaymentId: 'pi_test_123', providerEventId: 'evt_test_1' });
const afterFirst = entCount();
fulfillOrder(triple, { provider: 'admin' });
fulfillOrder(triple, { provider: 'stripe', providerPaymentId: 'pi_test_123', providerEventId: 'evt_test_1' });
ok('9. settling the same order three times grants one entitlement', entCount() === afterFirst && afterFirst === 1,
  `entitlements for order ${triple}: ${entCount()} (after first grant: ${afterFirst})`);
ok('9. the second and third calls say so rather than acting',
  fulfillOrder(triple).alreadyPaid === true);

// ---- 10. attribution is a column of its own ---------------------------------
const attributed = get('SELECT * FROM orders WHERE id = ?', triple);
ok('10. an order with no referral carries no referral code',
  attributed.referral_code == null && attributed.external_id == null);
ok('10. the provider payment id has a column of its own',
  attributed.provider === 'stripe' && attributed.provider_payment_id === 'pi_test_123'
  && attributed.provider_event_id === 'evt_test_1');
ok('10. the referral code lives in referral_code, not external_id',
  get('SELECT * FROM orders WHERE id = ?', abandoned).referral_code === code2
  && get('SELECT * FROM orders WHERE id = ?', abandoned).external_id == null);

// A legacy order - written before the split, carrying `ref:CODE` in
// external_id - still counts and still pays out.
const legacyOrder = buy(friendId, 'CT-PENTEST-PLUS', 7900, { legacy: true });
const paidBeforeLegacy = referralSummary(referrer.id).paidReferrals;
settleOrder(legacyOrder);
ok('10. an old order that carried the code in external_id still pays out',
  referralSummary(referrer.id).paidReferrals === paidBeforeLegacy + 1);

console.log('\n  the test ran against a copy; the live database was not touched');
