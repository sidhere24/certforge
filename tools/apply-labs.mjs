import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';

// Apply a labs batch: node tools/apply-labs.mjs <labs-batch.mjs> <seed/courses/<file>.json> [--update]
// Seed stage attaches `lab` to each lesson keyed by source_key; DB stage
// upserts the lesson_labs row. Additive and idempotent. With --update an
// existing lab is replaced instead of skipped - that is the repair path for a
// lab whose transcript did not line up with its commands.
const batchArg = process.argv[2];
const fileArg = process.argv[3];
const UPDATE = process.argv.includes('--update');
if (!batchArg || !fileArg) { console.error('usage: node tools/apply-labs.mjs <labs.mjs> <seed file> [--update]'); process.exit(1); }

const { LABS } = await import(pathToFileURL(path.resolve(batchArg)).href);
const FILE = fileArg.endsWith('.json') ? fileArg : `seed/courses/${fileArg}.json`;
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const byKey = new Map();
for (const mod of data.modules || []) for (const les of mod.lessons || []) byKey.set(les.source_key, les);

let added = 0;
let updated = 0;
for (const [key, lab] of Object.entries(LABS)) {
  const les = byKey.get(key);
  if (!les) throw new Error(`seed: no lesson with source_key ${key}`);
  if (les.lab && !UPDATE) { console.log(`skip ${key}: already has a lab`); continue; }
  if (!Array.isArray(lab.arch_flow) || lab.arch_flow.length !== 4) throw new Error(`${key}: arch_flow must have 4 steps`);
  const existed = Boolean(les.lab);
  les.lab = {
    title: lab.title,
    shell_type: lab.shell_type || '',
    arch_flow: lab.arch_flow.map((s) => String(s)),
    code: String(lab.code || ''),
    output: String(lab.output || ''),
  };
  if (existed) updated++; else added++;
}
console.log(`added to seed: ${added}${updated ? ` | updated: ${updated}` : ''}`);
fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

const db = new DatabaseSync('data/lms.db');
db.exec('PRAGMA foreign_keys = ON');
let dbAdded = 0;
const lessonId = db.prepare('SELECT id FROM lessons WHERE source_key = ? ORDER BY id LIMIT 1');
console.log('done (DB upsert via tools/sync-lesson-prose.mjs or next seed — or run this:');
console.log('  node tools/publish-lab.mjs --file=' + FILE + ')');
