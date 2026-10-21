// Does the referral engine do what it says?
//
// Run against a COPY of the live database, never the live one.
import fs from 'node:fs';
import path from 'node:path';

const QA_DIR = 'C:/Users/HP/AppData/Local/Temp/opencode/qa-ref';
fs.mkdirSync(QA_DIR, { recursive: true });
for (const f of ['', '-wal', '-shm']) {
  const s = `C:/CertForge/data/lms.db${f}`;
  if (fs.existsSync(s)) fs.copyFileSync(s, `${QA_DIR}/lms.db${f}`);
}
process.env.LMS_DB_PATH = `${QA_DIR}/lms.db`;
process.env.LMS_DATA_DIR = QA_DIR;

const { all, get, run } = await import('file:///C:/CertForge/src/db.js');
const { settleOrder } = await import('file:///C:/CertForge/src/pricing.js');
const { referralSummary, listReferralCredits, generateReferralCode } = await import('file:///C:/CertForge/src/queries.js');

const referrer = get("SELECT id, email FROM users WHERE role = 'learner' ORDER BY id LIMIT 1");
if (!referrer) { console.log('  no learner to test with'); process.exit(0); }
const code = generateReferralCode(referrer.id);
console.log(`  referrer: ${referrer.email} code ${code}`);

const friend = run(
  `INSERT INTO users(email, name, password_hash, role, status, created_at)
   VALUES(?,?,?,'learner','active',datetime('now'))`,
  `ref-test-${Date.now()}@example.com`, 'Referral Test', 'scrypt$qa$qa',
);
const friendId = Number(friend.lastInsertRowid);
console.log(`  friend:   id ${friendId}`);

const before = referralSummary(referrer.id);
console.log(`  before:   ${before.paidReferrals} paid referral(s), ${before.credits.length} credit(s)`);

// The friend buys a sprint pack with the referrer's code.
const orderId = Number(run(
  `INSERT INTO orders(user_id, plan, exam_id, band, amount_minor, currency, status, source, external_id, created_at)
   VALUES(?, 'sprint', 'CT-PENTEST-PLUS', 'A', 7900, 'USD', 'pending', 'manual', ?, datetime('now'))`,
  friendId, `ref:${code}`,
).lastInsertRowid);
console.log(`  order:    ${orderId} (pending)`);

// Nothing may be given away before the order is paid.
const mid = referralSummary(referrer.id);
console.log(`  before settlement: ${mid.paidReferrals} paid referral(s), ${mid.credits.length} credit(s)  <- must be unchanged`);

settleOrder(orderId);

const after = referralSummary(referrer.id);
const friendCredits = listReferralCredits(friendId);
const codeRow = get('SELECT usage_count, used_by FROM referral_codes WHERE code = ?', code);
console.log(`  after:    ${after.paidReferrals} paid referral(s), ${after.credits.length} credit(s) for the referrer`);
console.log(`  friend got: ${friendCredits.length} credit(s) (${friendCredits.map((c) => c.kind).join(', ') || 'none'})`);
console.log(`  code usage_count: ${codeRow.usage_count}, used_by: ${codeRow.used_by}`);
console.log(`  order status: ${get('SELECT status FROM orders WHERE id = ?', orderId).status}`);

// Settling twice must not pay out twice.
settleOrder(orderId);
const again = referralSummary(referrer.id);
console.log(`  settled twice: ${again.paidReferrals} paid referral(s), ${again.credits.length} credit(s)  <- must be unchanged`);

// A learner cannot use their own code.
const selfOrder = Number(run(
  `INSERT INTO orders(user_id, plan, exam_id, band, amount_minor, currency, status, source, external_id, created_at)
   VALUES(?, 'sprint', 'CT-PENTEST-PLUS', 'A', 7900, 'USD', 'pending', 'manual', ?, datetime('now'))`,
  referrer.id, `ref:${code}`,
).lastInsertRowid);
settleOrder(selfOrder);
const selfCheck = referralSummary(referrer.id);
console.log(`  self-referral: ${selfCheck.paidReferrals} paid referral(s)  <- must be unchanged`);

console.log('\n  the test database is a copy; the live one was not touched');
