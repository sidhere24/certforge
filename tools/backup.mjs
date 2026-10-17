// Consistent SQLite backup using VACUUM INTO (safe while the server is running).
// Usage: node tools/backup.mjs [outputDir]

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = process.env.LMS_DB_PATH || path.resolve(process.cwd(), 'data', 'lms.db');
const OUT_DIR = process.argv[2] || process.env.LMS_BACKUP_DIR || path.resolve(process.cwd(), 'backups');

if (!fs.existsSync(DB_PATH)) {
  console.error(`No database found at ${DB_PATH}`);
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-').replace('T', '_').slice(0, 19);
const dest = path.join(OUT_DIR, `lms-${stamp}.db`);

const db = new DatabaseSync(DB_PATH);
db.exec(`VACUUM INTO '${dest.replace(/'/g, "''")}'`);
db.close();

const sizeKb = Math.round(fs.statSync(dest).size / 1024);
console.log(`Backup written: ${dest} (${sizeKb} KB)`);
