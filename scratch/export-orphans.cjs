// Export DB-only questions (absent from every content file) so they are tracked
// rather than silently deleted. They stay live for learners.
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });

const seed = new Set();
const dir = "C:\\CertForge\\seed\\courses";
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
  let def; try { def = JSON.parse(fs.readFileSync(`${dir}\\${f}`, "utf8")); } catch { continue; }
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) if (q.prompt) seed.add(q.prompt);
}

const rows = db.prepare(`
  SELECT q.id, q.prompt, q.options, q.correct_index, q.difficulty, q.explanation, q.option_reasons,
         c.slug AS course, l.title AS lesson
  FROM questions q
  JOIN lessons l ON l.id = q.lesson_id
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  ORDER BY c.slug, q.id
`).all();

const orphans = rows.filter((r) => !seed.has(r.prompt)).map((r) => ({
  course: r.course,
  lesson: r.lesson,
  prompt: r.prompt,
  options: JSON.parse(r.options || "[]"),
  correct: r.correct_index,
  difficulty: r.difficulty,
  explanation: r.explanation,
  optionReasons: (() => { try { return JSON.parse(r.option_reasons || "[]"); } catch { return []; } })(),
}));

const out = {
  generated: new Date().toISOString(),
  note: "Questions present in the live database but absent from every seed/courses file. They remain live. Merge into the matching course file (or delete) after review - do not delete blind, several sit on courses with paying learners.",
  count: orphans.length,
  questions: orphans,
};
fs.writeFileSync("C:\\CertForge\\incoming\\orphaned-db-questions.json", JSON.stringify(out, null, 1) + "\n", "utf8");
console.log(`exported ${orphans.length} orphaned question(s) to incoming/orphaned-db-questions.json`);
const byCourse = {};
for (const o of orphans) byCourse[o.course] = (byCourse[o.course] || 0) + 1;
console.log(JSON.stringify(byCourse));
