import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const out = `backups/lms-pre-publish-${stamp}.db`;
const db = new DatabaseSync('data/lms.db');
db.exec(`VACUUM INTO '${out}'`);
console.log('backup written:', out, (fs.statSync(out).size / 1048576).toFixed(2), 'MB');
