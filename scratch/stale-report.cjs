const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const fs = require("fs");
const seed = new Set();
const dir = "C:\\CertForge\\seed\\courses";
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
  let def; try { def = JSON.parse(fs.readFileSync(`${dir}\\${f}`, "utf8")); } catch { continue; }
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (q.prompt) seed.add(q.prompt);
  }
}
const rows = db.prepare(`
  SELECT q.id, q.prompt, c.slug FROM questions q
  JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
`).all();
const stale = rows.filter((r) => !seed.has(r.prompt));
console.log("stale rows:", stale.length);
const byCourse = {};
for (const s of stale) byCourse[s.slug] = (byCourse[s.slug] || 0) + 1;
console.log(JSON.stringify(byCourse, null, 1));
console.log("\nsample prompts:");
for (const s of stale.slice(0, 6)) console.log(`  [${s.slug}] ${s.prompt.slice(0, 95)}`);
