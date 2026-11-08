// Weekly digest: the numbers a growing site wants every Monday.
//
// Read-only against the live database. Answers four questions, in one place,
// so the day ads start the history already exists:
//   - signups per day (last 7 days)
//   - onboarding completion (started / finished / rate)
//   - mock starts and completions, last 7 days
//   - paid orders by band (free→paid conversion denominator by region)
//
// Usage: npm run digest   (node tools/weekly-digest.mjs)
//        node tools/weekly-digest.mjs --days 30

import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.LMS_DB
  || path.join(__dirname, '..', 'data', 'lms.db');

const days = Number(process.argv.find((a) => a.startsWith('--days='))?.slice(7))
  || Number(process.argv[process.argv.indexOf('--days') + 1])
  || 7;

const db = new DatabaseSync(DB_PATH, { readOnly: true });
const q = (sql, ...args) => db.prepare(sql).get(...args);

const fmt = (n) => Number(n || 0).toLocaleString('en-US');
const bar = (n, max) => '█'.repeat(Math.round((n / Math.max(1, max)) * 24));

console.log(`\nCertForge weekly digest — last ${days} day${days === 1 ? '' : 's'}\n${'='.repeat(60)}\n`);

// --- signups per day --------------------------------------------------------
console.log('Signups per day');
const signups = db.prepare(
  `SELECT date(created_at) AS day, COUNT(*) AS n FROM users
    WHERE created_at >= datetime('now', ?) GROUP BY day ORDER BY day`,
).all(`-${days} days`);
const maxSignup = Math.max(1, ...signups.map((r) => r.n));
for (const r of signups) console.log(`  ${r.day}  ${bar(r.n, maxSignup)} ${r.n}`);
if (!signups.length) console.log('  (none)');
const totalSignups = signups.reduce((a, r) => a + r.n, 0);
console.log(`  TOTAL: ${fmt(totalSignups)} signups\n`);

// --- onboarding --------------------------------------------------------------
console.log('Onboarding funnel');
const started = q("SELECT COUNT(*) n FROM onboarding_diagnostics")?.n || 0;
const startedWindow = q(
  "SELECT COUNT(*) n FROM onboarding_diagnostics WHERE taken_at >= datetime('now', ?)",
  `-${days} days`,
)?.n || 0;
console.log(`  Diagnostics taken (all time): ${fmt(started)}`);
console.log(`  Diagnostics taken (window):   ${fmt(startedWindow)}`);

// --- mocks -------------------------------------------------------------------
console.log('\nTimed mocks');
const mocks = q(
  `SELECT COUNT(*) n FROM practice_attempts
    WHERE kind = 'mock' AND created_at >= datetime('now', ?)`,
  `-${days} days`,
)?.n || 0;
const mocksTotal = q("SELECT COUNT(*) n FROM practice_attempts WHERE kind = 'mock'")?.n || 0;
console.log(`  Mocks submitted (window): ${fmt(mocks)}`);
console.log(`  Mocks submitted (all time): ${fmt(mocksTotal)}`);

// --- money -------------------------------------------------------------------
console.log('\nPaid orders by band (window)');
const byBand = db.prepare(
  `SELECT band, COUNT(*) AS paid, SUM(amount_minor) AS minor
     FROM orders WHERE status = 'paid' AND created_at >= datetime('now', ?)
     GROUP BY band ORDER BY band`,
).all(`-${days} days`);
if (!byBand.length) console.log('  (none)');
for (const r of byBand) {
  const cur = r.band === 'A' ? '$' : '₹';
  console.log(`  Band ${r.band}: ${fmt(r.paid)} orders · ${cur}${((r.minor || 0) / 100).toFixed(2)}`);
}
const paid = q("SELECT COUNT(*) n FROM orders WHERE status = 'paid'")?.n || 0;
const pending = q("SELECT COUNT(*) n FROM orders WHERE status = 'pending'")?.n || 0;
console.log(`  Paid orders (all time): ${fmt(paid)} · Pending: ${fmt(pending)}`);

console.log(`\nDB: ${DB_PATH}\n`);
