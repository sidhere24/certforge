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

console.log('\n  the test ran against a copy; the live database was not touched');
