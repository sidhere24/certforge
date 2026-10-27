// Repair the mechanical prose defects in the seed course library, and publish
// the repaired prose to the live database.
//
// WHAT IT FIXES (only things that are objectively broken)
//   1. A heading with an unclosed bold marker: `## In practice**`.
//   2. A numbered or bulleted key term whose bold opener is never closed:
//      `1. **serverless - A model ...` becomes `1. **serverless** - A model ...`.
//   3. A doubled word that is not English idiom, using an explicit reviewed
//      list - the tool prints every candidate, and only listed ones are fixed.
//   4. A leaked HTML entity in prose (`&amp;` shown literally).
//
// WHAT IT DOES NOT FIX
//   Long sentences, wordy phrases, thin module introductions, undefined
//   acronyms. Those need an author, not a regex, and are reported by
//   tools/audit-library-prose.mjs as clarity work.
//
// SAFETY
//   - Questions are never read or written.
//   - Dry run by default. --apply writes the seed files; --publish also updates
//     the matching course, module and lesson rows, matched by slug + title.
//   - A second run reports zero changes, so it is idempotent.
//
// Usage:
//   node tools/repair-prose-defects.mjs                 # list candidates
//   node tools/repair-prose-defects.mjs --apply         # write seed files
//   node tools/repair-prose-defects.mjs --apply --publish
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  mechanicalDefects,
  maskTechnical,
  unclosedBoldLines,
  leakedEntityHits,
} from './lib/prose-rules.mjs';

const APPLY = process.argv.includes('--apply');
const PUBLISH = process.argv.includes('--publish');
const DIR = path.join('seed', 'courses');

// Every doubled word that was reviewed and is genuinely a repeat. Adding to
// this list is a content decision, so it is kept explicit rather than inferred.
const REVIEWED_DOUBLES = [
  // "Google Cloud Cloud DNS" and "Cloud Cloud's nameservers" - one Cloud too many.
  'Cloud Cloud',
  // "fails over over DNS" - a duplicated preposition.
  'over over',
  // "the access control control families" - a duplicated noun.
  'control control',
  // "Oracle AI Database Database Performance Tuning Guide" - one Database too many.
  'Database Database',
  // NOT "Cloud Build build": that is the product name Cloud Build followed by
  // the noun build ("a Cloud Build build is described by a build configuration
  // file"), and removing a word would make it wrong.
];

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

function decodeEntities(text) {
  return String(text).replace(/&(amp|lt|gt|quot|#\d+);/g, (m) => {
    if (ENTITIES[m]) return ENTITIES[m];
    const code = Number(m.slice(2, -1));
    return Number.isInteger(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : m;
  });
}

// Prose that is broken in a way no general rule can see: a mangled sentence, a
// duplicated word that is correct in another context, a code keyword that reads
// like a repeat. Each one is reviewed, scoped to a file and matched exactly, so
// it cannot fire anywhere else.
const CONTEXT_FIXES = [
  { file: 'az-700.json', from: 'deployed in active active or active passive styles', to: 'deployed in active-active or active-passive styles' },
  { file: 'ccna-automation.json', from: 'the kind of test test-driven development produces first', to: 'the kind of test that test-driven development produces first' },
  { file: 'ccnp-dc.json', from: 'E-port port channels bundle inter-switch links', to: 'E-port channels bundle inter-switch links' },
  { file: 'sap-abapd.json', from: 'named with WITH KEY or USING KEY', to: 'named with `WITH KEY` or `USING KEY`' },
  { file: 'sap-abapd.json', from: 'and SET LOCKS locks instances', to: 'and `SET LOCKS` locks instances' },
  { file: 'sap-abapd.json', from: 'The statement block CLASS class DEFINITION to ENDCLASS declares', to: 'The statement block `CLASS class DEFINITION` to `ENDCLASS` declares' },
  { file: 'sf-appb.json', from: 'from the Lightning Component component in App Builder', to: 'from the Lightning Component in App Builder' },
  { file: 'isc2-cissp.json', from: 'The **star property** property**, or confidentiality property, says', to: 'The **star property**, or confidentiality property, says' },
];

// Fix one block of prose. Returns { text, changes: [...] }.
function repairText(kind, text, where, file) {
  let out = String(text ?? '');
  const changes = [];

  // 1 + 2: bold markers, line by line, outside fenced code.
  const lines = out.split('\n');
  let inFence = false;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const masked = maskTechnical(line, { keepHeadings: true });
    if ((masked.match(/\*\*/g) || []).length % 2 === 0) continue;

    // A heading that ends with a stray closer.
    const heading = line.match(/^(#{1,6}\s+.*?)\*\*\s*$/);
    if (heading && (heading[1].match(/\*\*/g) || []).length % 2 === 0) {
      lines[i] = heading[1].trimEnd();
      changes.push({ rule: 'heading-bold', from: line.trim(), to: lines[i].trim() });
      continue;
    }
    // A key-term bullet whose opener is never closed: close it before the dash.
    const bullet = line.match(/^(\s*(?:\d+\.|[-*])\s+)\*\*([^*]+?)\s+[-\u2013\u2014]\s+(.+)$/);
    if (bullet) {
      lines[i] = `${bullet[1]}**${bullet[2].trim()}** - ${bullet[3]}`;
      changes.push({ rule: 'term-bold', from: line.trim(), to: lines[i].trim() });
    }
  }
  out = lines.join('\n');

  // 3: reviewed doubled words, whole-word and case-exact.
  for (const phrase of REVIEWED_DOUBLES) {
    const [a, b] = phrase.split(' ');
    const re = new RegExp(`\\b${a}\\s+${b}\\b`, 'g');
    if (re.test(out)) {
      out = out.replace(re, b);
      changes.push({ rule: 'doubled-word', from: phrase, to: b });
    }
  }

  // 3b: reviewed, file-scoped repairs.
  for (const fix of CONTEXT_FIXES) {
    if (fix.file !== file || !out.includes(fix.from)) continue;
    out = out.split(fix.from).join(fix.to);
    changes.push({ rule: 'reviewed-context', from: fix.from, to: fix.to });
  }

  // 4: leaked entities in prose. Skip a block that still contains a fence,
  // because a code sample may legitimately show the entity as text.
  if (!/```/.test(out) && leakedEntityHits(out).length) {
    const before = out;
    out = decodeEntities(out);
    if (out !== before) changes.push({ rule: 'entity', from: leakedEntityHits(before).map((h) => h.sample).join(' '), to: 'decoded' });
  }

  return { text: out, changes };
}

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
const report = [];
const touchedFiles = [];

for (const file of files) {
  const full = path.join(DIR, file);
  const bank = JSON.parse(fs.readFileSync(full, 'utf8'));
  let changed = false;
  const entries = [];

  const handle = (kind, where, text, setter) => {
    const { text: next, changes } = repairText(kind, text, where, file);
    if (changes.length) {
      setter(next);
      entries.push({ kind, where, changes });
      changed = true;
    }
  };

  handle('course-summary', `${bank.slug} / summary`, bank.summary, (v) => { bank.summary = v; });
  handle('course-description', `${bank.slug} / description`, bank.description, (v) => { bank.description = v; });

  for (const mod of bank.modules || []) {
    handle('module', `${bank.slug} / ${mod.title}`, mod.summary, (v) => { mod.summary = v; });
    for (const lesson of mod.lessons || []) {
      handle('lesson-overview', `${bank.slug} / ${mod.title} / ${lesson.title}`, lesson.overview, (v) => { lesson.overview = v; });
      handle('lesson-content', `${bank.slug} / ${mod.title} / ${lesson.title}`, lesson.content, (v) => { lesson.content = v; });
    }
  }

  if (changed) {
    report.push({ file, entries });
    touchedFiles.push(full);
    if (APPLY) fs.writeFileSync(full, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  }
}

// Anything still broken after the repairs, plus every unrepaired candidate,
// so the reader can see what was left and why.
const residual = [];
for (const file of files) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const d of mechanicalDefects(lesson.content || '')) {
        residual.push({ file, where: `${mod.title} / ${lesson.title}`, ...d });
      }
    }
  }
}

console.log(`files scanned: ${files.length}`);
console.log(`files with repairs: ${report.length}`);
let total = 0;
for (const { file, entries } of report) {
  for (const e of entries) {
    for (const c of e.changes) {
      total += 1;
      console.log(`  ${APPLY ? 'FIXED ' : 'WOULD '} ${file} | ${e.kind} | ${e.where}`);
      console.log(`         ${c.rule}: ${JSON.stringify(c.from).slice(0, 140)} -> ${JSON.stringify(c.to).slice(0, 140)}`);
    }
  }
}
console.log(`\nrepairs: ${total}`);

if (residual.length) {
  console.log(`\nstill reported after repair (${residual.length}) - review, do not auto-fix:`);
  for (const r of residual.slice(0, 40)) console.log(`  ${r.file} | ${r.where} | ${r.kind} | ${r.detail} | ${JSON.stringify(r.sample).slice(0, 160)}`);
}

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write the seed files.');
  process.exit(0);
}

if (PUBLISH) {
  const db = new DatabaseSync(path.join('data', 'lms.db'));
  const findCourse = db.prepare('SELECT id, summary, description FROM courses WHERE slug = ?');
  const findModule = db.prepare('SELECT id, summary FROM modules WHERE course_id = ? AND title = ?');
  const findLesson = db.prepare('SELECT id, content, overview FROM lessons WHERE module_id = ? AND title = ?');
  const setCourse = db.prepare('UPDATE courses SET summary = ?, description = ? WHERE id = ?');
  const setModule = db.prepare('UPDATE modules SET summary = ? WHERE id = ?');
  const setLesson = db.prepare('UPDATE lessons SET content = ?, overview = ? WHERE id = ?');
  let courses = 0;
  let modules = 0;
  let lessons = 0;
  const missed = [];
  const drift = [];

  // Publish only a difference this tool owns: the live text, run through the
  // same repairs, must equal the seed text. Anything else is a deliberate edit
  // made elsewhere, and is reported rather than overwritten.
  const owned = (kind, live, seed, where, file) => {
    if (String(live ?? '') === String(seed ?? '')) return false;
    const { text } = repairText(kind, live ?? '', where, file);
    if (text === String(seed ?? '')) return true;
    drift.push(`${where} (live text differs for another reason)`);
    return false;
  };

  db.exec('BEGIN');
  try {
    for (const file of files) {
      const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
      const c = findCourse.get(bank.slug);
      if (!c) { missed.push(`course ${bank.slug}`); continue; }
      const courseOwned =
        owned('course-summary', c.summary, bank.summary, `${bank.slug} / summary`, file) ||
        owned('course-description', c.description, bank.description, `${bank.slug} / description`, file);
      if (courseOwned) {
        setCourse.run(bank.summary, bank.description, c.id);
        courses += 1;
      }
      for (const mod of bank.modules || []) {
        const m = findModule.get(c.id, mod.title);
        if (!m) { missed.push(`module ${bank.slug} / ${mod.title}`); continue; }
        if (owned('module', m.summary, mod.summary, `${bank.slug} / ${mod.title}`, file)) {
          setModule.run(mod.summary, m.id);
          modules += 1;
        }
        for (const lesson of mod.lessons || []) {
          const where = `${bank.slug} / ${mod.title} / ${lesson.title}`;
          const l = findLesson.get(m.id, lesson.title);
          if (!l) { missed.push(`lesson ${where}`); continue; }
          const contentOwned = owned('lesson-content', l.content, lesson.content, where, file);
          const overviewOwned = owned('lesson-overview', l.overview, lesson.overview, where, file);
          if (contentOwned || overviewOwned) {
            setLesson.run(lesson.content ?? null, lesson.overview ?? null, l.id);
            lessons += 1;
          }
        }
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  } finally {
    db.close();
  }
  console.log(`published: ${courses} course(s), ${modules} module(s), ${lessons} lesson(s)`);
  for (const m of missed) console.log(`  MISSING ${m}`);
  for (const d of drift) console.log(`  KEPT LIVE ${d}`);
}
