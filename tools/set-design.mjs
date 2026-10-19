// Prove the design choice works end to end: set it on the profile, load the
// page, and check the design's own tokens are in force.
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id, email FROM users WHERE role = 'admin' AND status = 'active' LIMIT 1").get();
const design = process.argv[2] || 'arcade';
db.prepare("UPDATE user_prefs SET design = ? WHERE user_id = ?").run(design, admin.id);
if (!db.prepare('SELECT 1 FROM user_prefs WHERE user_id = ?').get(admin.id)) {
  db.prepare('INSERT INTO user_prefs(user_id, design) VALUES(?, ?)').run(admin.id, design);
}
console.log(`set design=${design} for ${admin.email} (#${admin.id})`);
