const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const all = db.prepare(`
  SELECT q.id, q.prompt, q.correct_index, q.option_reasons, c.slug
  FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id
  WHERE q.option_reasons != '[]'
`).all();
let n = 0;
for (const r of all) {
  let rs; try { rs = JSON.parse(r.option_reasons); } catch { continue; }
  if (!Array.isArray(rs) || !rs.length) continue;
  const hasCorrect = rs.some((x) => /^\s*correct\b/i.test(String(x)));
  const hasIncorrect = rs.some((x) => /^\s*incorrect\b/i.test(String(x)));
  if (!hasCorrect && hasIncorrect) {
    n++;
    console.log(`\n#${r.id} [${r.slug}] key=${r.correct_index} :: ${r.prompt.slice(0, 70)}`);
    rs.forEach((x, i) => console.log(`   [${i}] ${String(x).slice(0, 100)}`));
  }
}
console.log(`\ntotal leaky: ${n}`);
