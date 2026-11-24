// Normalises stored per-option reasons: strips any leading Correct/Incorrect/
// Right/Wrong/True/False label, so no option is identifiable by its label.
// Text-only change; answer keys and learner data are never touched.
import { DatabaseSync } from "node:sqlite";

const DB = process.env.LMS_DB_PATH || "C:\\CertForge\\data\\lms.db";
const WRITE = process.argv.includes("--write");
const db = new DatabaseSync(DB);
const LABEL = /^(?:correct|incorrect|right|wrong|true|false)\s*[:.\-–—]\s*/i;

const rows = db.prepare("SELECT id, option_reasons FROM questions WHERE option_reasons != '[]'").all();
const updates = [];
for (const r of rows) {
  let reasons;
  try { reasons = JSON.parse(r.option_reasons); } catch { continue; }
  if (!Array.isArray(reasons) || !reasons.length) continue;
  const cleaned = reasons.map((x) => String(x).replace(LABEL, "").trim());
  if (JSON.stringify(cleaned) !== JSON.stringify(reasons)) updates.push({ id: r.id, cleaned });
}

console.log(`rows scanned: ${rows.length} | rows needing normalisation: ${updates.length}`);
if (!WRITE) {
  console.log("Dry run. Re-run with --write to apply.\n");
  for (const u of updates.slice(0, 3)) console.log(`  #${u.id} -> ${u.cleaned[0].slice(0, 90)}`);
  process.exit(0);
}

const stmt = db.prepare("UPDATE questions SET option_reasons = ? WHERE id = ?");
db.exec("BEGIN IMMEDIATE");
try {
  for (const u of updates) stmt.run(JSON.stringify(u.cleaned), u.id);
  db.exec("COMMIT");
  console.log(`updated ${updates.length} question(s).`);
} catch (e) {
  db.exec("ROLLBACK");
  console.error("rolled back:", e.message);
  process.exit(1);
}
db.close();
