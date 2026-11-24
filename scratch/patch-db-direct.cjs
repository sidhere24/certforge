const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const DB = "C:\\CertForge\\data\\lms.db";
const WRITE = process.argv.includes("--write");
const db = new DatabaseSync(DB);

function seedQuestion(slug, probe) {
  const def = JSON.parse(fs.readFileSync(`C:\\CertForge\\seed\\courses\\${slug}.json`, "utf8"));
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (String(q.prompt).includes(probe)) return q;
  }
  return null;
}

const fixes = [
  ["ct-linux-plus", "Which vmstat column indicates memory swapped in and out"],
  ["ct-linux-plus", "Which command shows block device I/O statistics per device"],
  ["ct-linux-plus", "Which Git command shows changes not yet staged for commit"],
];

for (const [slug, probe] of fixes) {
  const q = seedQuestion(slug, probe);
  if (!q) { console.log(`!! no seed question for "${probe}"`); continue; }
  const rows = db.prepare("SELECT id, correct_index, length(option_reasons) AS rlen FROM questions WHERE prompt LIKE ?").all("%" + probe + "%");
  console.log(`\n${probe.slice(0, 55)}`);
  console.log(`  seed: correct=${q.correct} reasons=${(q.optionReasons || []).length}`);
  for (const r of rows) console.log(`  db #${r.id}: correct_index=${r.correct_index} reasonsLen=${r.rlen}`);
  if (rows.length === 1) {
    if (!WRITE) { console.log("  -> would update"); continue; }
    db.prepare("UPDATE questions SET options = ?, correct_index = ?, explanation = ?, option_reasons = ? WHERE id = ?")
      .run(JSON.stringify(q.options), q.correct, q.explanation || "", JSON.stringify(q.optionReasons || []), rows[0].id);
    console.log(`  -> updated #${rows[0].id} to correct_index=${q.correct}`);
  } else {
    console.log(`  -> ${rows.length} rows matched; skipping`);
  }
}

// rhce: delete the malformed duplicate row (3 reasons for 4 options)
const probe = "A colleague expects the managed node to evaluate the Jinja2";
const dup = db.prepare("SELECT id, option_reasons FROM questions WHERE prompt LIKE ?").all("%" + probe + "%");
console.log(`\nrhce duplicate rows: ${dup.length}`);
for (const d of dup) {
  let n = 0; try { n = JSON.parse(d.option_reasons).length; } catch {}
  console.log(`  db #${d.id}: reasons=${n}`);
}
const bad = dup.filter((d) => { try { return JSON.parse(d.option_reasons).length !== 4; } catch { return true; } });
if (bad.length === 1) {
  if (WRITE) { db.prepare("DELETE FROM questions WHERE id = ?").run(bad[0].id); console.log(`  -> deleted #${bad[0].id}`); }
  else console.log(`  -> would delete #${bad[0].id}`);
} else {
  console.log(`  -> ${bad.length} malformed rows; skipping`);
}

if (!WRITE) console.log("\nDry run. Re-run with --write.");
db.close();
