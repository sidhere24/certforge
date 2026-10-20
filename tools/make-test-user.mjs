// Create a test learner with a known password, for checking a page end to end.
//
//   node tools/make-test-user.mjs <email> <password>
import { hashPassword } from '../src/auth.js';
import { get, run } from '../src/db.js';

const email = String(process.argv[2] || 'reader@example.com').trim().toLowerCase();
const password = String(process.argv[3] || 'read-me-please-1');

const existing = get('SELECT id, status FROM users WHERE email = ?', email);
if (existing) {
  run('UPDATE users SET password_hash = ?, status = ?, approved_at = datetime(\'now\'), email_verified_at = datetime(\'now\') WHERE id = ?',
    hashPassword(password), 'active', existing.id);
  console.log(`updated ${email} (id ${existing.id}) - password set, status active`);
} else {
  const info = run(
    `INSERT INTO users(email, name, password_hash, role, status, approved_at, email_verified_at)
     VALUES(?, ?, ?, 'learner', 'active', datetime('now'), datetime('now'))`,
    email, 'Test Reader', hashPassword(password),
  );
  console.log(`created ${email} (id ${Number(info.lastInsertRowid)}) - password "${password}"`);
}
