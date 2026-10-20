// Remove the test artefacts.
//
// Everything the checkout, the mock and the referral were tested with lives
// on two accounts that exist only for that. The numbers on the admin console
// should be the ones a real learner produced, and the real learner is
// nobody yet.
//
// Usage: node tools/clear-test-data.mjs [--dry-run]
import { all, get, run, tx } from '../src/db.js';

const DRY = process.argv.includes('--dry-run');
const TEST_EMAILS = ['reader@example.com', 'buyer@example.com'];
const ids = all(`SELECT id FROM users WHERE email IN (${TEST_EMAILS.map(() => '?').join(',')})`, ...TEST_EMAILS).map((r) => r.id);

if (!ids.length) {
  console.log('no test accounts to clear');
  process.exit(0);
}
const ph = ids.map(() => '?').join(',');

const counts = {
  mocks: get(`SELECT COUNT(*) n FROM practice_attempts WHERE user_id IN (${ph})`, ...ids).n,
  orders: get(`SELECT COUNT(*) n FROM orders WHERE user_id IN (${ph})`, ...ids).n,
  entitlements: get(`SELECT COUNT(*) n FROM entitlements WHERE user_id IN (${ph})`, ...ids).n,
  discounts: get(`SELECT COUNT(*) n FROM discount_applications WHERE user_id IN (${ph})`, ...ids).n,
  codes: get(`SELECT COUNT(*) n FROM referral_codes WHERE user_id IN (${ph})`, ...ids).n,
  sessions: get(`SELECT COUNT(*) n FROM sessions WHERE user_id IN (${ph})`, ...ids).n,
};

if (!DRY) {
  tx(() => {
    run(`UPDATE referral_codes SET usage_count = 0, used_by = NULL, used_at = NULL WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM discount_applications WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM entitlements WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM orders WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM practice_attempts WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM practice_sessions WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM question_seen WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM lesson_progress WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM task_progress WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM quiz_attempts WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM flashcard_reviews WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM activity WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM streak_freezes WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM enrollments WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM sessions WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM user_prefs WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM referral_codes WHERE user_id IN (${ph})`, ...ids);
    run(`DELETE FROM users WHERE id IN (${ph})`, ...ids);
  });
}

console.log(`test accounts: ${ids.length}`);
for (const [k, v] of Object.entries(counts)) console.log(`  ${k}: ${v} removed`);
console.log(DRY ? 'dry run: nothing changed' : 'the test data is gone');
