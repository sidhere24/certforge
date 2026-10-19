import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id FROM users WHERE role='admin' AND status='active' LIMIT 1").get();
const sid = 'vis-' + Date.now();
db.prepare('INSERT INTO sessions(id, user_id, created_at, expires_at, user_agent) VALUES(?, ?, ?, ?, ?)')
  .run(sid, admin.id, new Date().toISOString(), new Date(Date.now() + 3600_000).toISOString(), 'vis');
fs.writeFileSync('C:/Users/HP/AppData/Local/Temp/opencode/vis-session.txt', sid);
console.log(sid);
