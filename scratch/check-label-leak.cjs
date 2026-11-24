const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT q.id, q.prompt, q.correct_index, q.option_reasons
  FROM questions q
  JOIN lessons l ON l.id = q.lesson_id
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  WHERE c.slug IN ('gate-me','gate-ce','ssc-cgl','cat') AND q.option_reasons != '[]'
  ORDER BY q.id DESC LIMIT 4
`).all();
for (const r of rows) {
  console.log(`\n#${r.id} key=${r.correct_index} :: ${r.prompt.slice(0, 70)}`);
  const reasons = JSON.parse(r.option_reasons);
  reasons.forEach((x, i) => console.log(`   [${i}] ${String(x).slice(0, 95)}`));
}
// Count bank-wide: reasons carrying Incorrect: but no Correct: label
const all = db.prepare("SELECT option_reasons FROM questions WHERE option_reasons != '[]'").all();
let leak = 0;
for (const r of all) {
  let rs; try { rs = JSON.parse(r.option_reasons); } catch { continue; }
  if (!Array.isArray(rs) || !rs.length) continue;
  const hasCorrect = rs.some((x) => /^\s*correct\b/i.test(String(x)));
  const hasIncorrect = rs.some((x) => /^\s*incorrect\b/i.test(String(x)));
  if (!hasCorrect && hasIncorrect) leak++;
}
console.log(`\nbank-wide: rows where distractors keep "Incorrect:" but the answer keeps no label: ${leak}`);
