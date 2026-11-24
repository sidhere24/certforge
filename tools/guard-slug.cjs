// Pre-apply guard: ensure an incoming file's slug matches a real course.
// Agents have twice invented a slug (cams-pyq, cma-p1-pyq) that looked plausible
// but did not exist. apply-course-file refuses those, but it does so only after
// the merge attempt; this check makes the failure explicit and corrects it.
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const file = process.argv[2];
const FIX = process.argv.includes("--fix");
if (!file) { console.error("usage: node guard-slug.cjs incoming/x.json [--fix]"); process.exit(2); }

const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const def = JSON.parse(fs.readFileSync(file, "utf8"));
const exact = db.prepare("SELECT slug, exam_id, title FROM courses WHERE slug = ?").get(def.slug);
if (exact) { console.log(`slug OK: ${def.slug} (exam ${exact.exam_id})`); process.exit(0); }

// Try to find the intended course by the exam code or a close slug match.
const byExam = db.prepare("SELECT slug, exam_id, title FROM courses WHERE exam_id = ? OR exam_id = ?").get(def.exam, String(def.exam).toUpperCase());
const guess = byExam || db.prepare("SELECT slug, exam_id, title FROM courses WHERE slug LIKE ? OR title LIKE ? LIMIT 1")
  .get(`%${String(def.slug).split("-")[0]}%`, `%${String(def.title || "").slice(0, 20)}%`);

console.log(`slug NOT FOUND: ${def.slug}`);
if (!guess) { console.log("no candidate course found - refusing"); process.exit(1); }
console.log(`candidate: ${guess.slug} (exam ${guess.exam_id}) :: ${guess.title}`);
if (!FIX) { console.log("re-run with --fix to rewrite the file to this slug"); process.exit(1); }

def.slug = guess.slug;
def.exam = guess.exam_id;
def.title = guess.title;
fs.writeFileSync(file, JSON.stringify(def, null, 2) + "\n", "utf8");
console.log(`rewrote ${file} to slug ${guess.slug}`);
