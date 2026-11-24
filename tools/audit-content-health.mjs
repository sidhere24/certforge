// Content audit: measurable health of the question bank, per course.
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });

const courses = db.prepare(`
  SELECT c.slug, c.title, c.exam_id, e.status AS exam_status, e.vendor,
    (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS modules,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS lessons,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS questions,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id
       WHERE m.course_id = c.id
         AND (SELECT COUNT(*) FROM questions q WHERE q.lesson_id = l.id) < 3) AS thin_lessons
  FROM courses c LEFT JOIN exams e ON e.id = c.exam_id
  WHERE c.published = 1
`).all();

const total = courses.reduce((a, c) => a + c.questions, 0);
console.log(`published courses: ${courses.length} | questions: ${total}`);

const buckets = [[0, 0], [1, 5], [6, 15], [16, 30], [31, 60], [61, 120], [121, 99999]];
console.log("\nquestions per course:");
for (const [lo, hi] of buckets) {
  const n = courses.filter((c) => c.questions >= lo && c.questions <= hi).length;
  console.log(`  ${String(lo).padStart(3)}-${String(hi === 99999 ? "+" : hi).padEnd(5)} : ${String(n).padStart(3)} courses`);
}

const thin = courses.filter((c) => c.questions < 16).sort((a, b) => a.questions - b.questions);
console.log(`\ncourses under 16 questions: ${thin.length} (these cannot support a 10-question practice draw without repeats)`);
for (const c of thin.slice(0, 20)) console.log(`  ${String(c.questions).padStart(3)}q  ${c.slug}`);

const noAsset = courses.filter((c) => c.questions === 0);
console.log(`\ncourses with ZERO questions: ${noAsset.length}`);

// Answer-position balance across the whole bank
const pos = db.prepare(`SELECT correct_index, COUNT(*) n FROM questions GROUP BY correct_index ORDER BY correct_index`).all();
console.log("\nanswer position balance (bank-wide):");
const posTotal = pos.reduce((a, p) => a + p.n, 0);
for (const p of pos) console.log(`  ${String.fromCharCode(65 + p.correct_index)}: ${p.n} (${((p.n / posTotal) * 100).toFixed(1)}%)`);

// Difficulty coverage
const diff = db.prepare(`SELECT difficulty, COUNT(*) n FROM questions GROUP BY difficulty ORDER BY difficulty`).all();
console.log("\ndifficulty distribution:");
for (const d of diff) console.log(`  level ${d.difficulty}: ${d.n} (${((d.n / posTotal) * 100).toFixed(1)}%)`);

// Explanations present?
const noExp = db.prepare(`SELECT COUNT(*) n FROM questions WHERE explanation IS NULL OR TRIM(explanation) = ''`).get().n;
const noReasons = db.prepare(`SELECT COUNT(*) n FROM questions WHERE option_reasons IS NULL OR option_reasons = '[]'`).get().n;
console.log(`\nquestions without an explanation: ${noExp}`);
console.log(`questions without per-option reasons: ${noReasons}`);
