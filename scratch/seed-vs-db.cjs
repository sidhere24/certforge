// Compare every seed/courses/*.json (modules, lessons) against the real DB.
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });

const dir = "C:\\CertForge\\seed\\courses";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => path.join(dir, f));

function countLessons(courseFile) {
  const data = JSON.parse(fs.readFileSync(courseFile, "utf8"));
  const modules = (data.modules || []).map((m) => ({
    title: m.title,
    lessons: (m.lessons || []).length,
    lessonsList: (m.lessons || []).map((l) => l.title),
  }));
  return { slug: data.slug, exam: data.exam, modules, totalLessons: modules.reduce((a, m) => a + m.lessons, 0), totalQuestions: (data.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + ((l.questions || []).length), 0), 0) };
}

const report = [];
for (const file of files) {
  let seed;
  try { seed = countLessons(file); } catch (e) { report.push({ slug: path.basename(file), seedParseError: String(e) }); continue; }
  const dbRow = db.prepare("SELECT id, slug, title, position, published FROM courses WHERE slug = ?").get(seed.slug);
  if (!dbRow) {
    report.push({ slug: seed.slug, inSeed: true, inDb: false, seedLessons: seed.totalLessons });
    continue;
  }
  const dbModules = db.prepare("SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position").all(dbRow.id);
  const dbLessons = db.prepare("SELECT l.id, l.title, l.source_key, lm.position AS module_pos FROM lessons l JOIN modules lm ON lm.id = l.module_id WHERE lm.course_id = ? ORDER BY lm.position, l.position").all(dbRow.id);
  report.push({
    slug: seed.slug,
    inSeed: true, inDb: true,
    seedLessons: seed.totalLessons,
    dbLessons: dbLessons.length,
    missing: seed.totalLessons > dbLessons.length,
    delta: seed.totalLessons - dbLessons.length,
    seedModules: seed.modules.map((m) => `${m.title}=${m.lessons}`).join(" | "),
    dbModules: dbModules.map((m) => `${m.title}`).join(" | "),
    dbLessonTitles: dbLessons.map((l) => l.title),
  });
}

const missing = report.filter((r) => r.missing);
const zero = report.filter((r) => r.inSeed && r.inDb && r.dbLessons === 0);
console.log("Total seed files:", report.length, "| in DB:", report.filter((r) => r.inDb).length);
console.log("Courses with DB lessons < seed lessons:", missing.length);
for (const r of missing) console.log(`  ${r.slug}: seed=${r.seedLessons} db=${r.dbLessons} delta=${r.delta} modules[seed]: ${r.seedModules}`);
console.log("\nFull list (all courses, sorted by delta):");
const sorted = [...report].sort((a, b) => (b.dbLessons - a.seedLessons) - (a.dbLessons - b.seedLessons));
for (const r of sorted) console.log(`  ${r.slug}: seedLessons=${r.seedLessons} dbLessons=${r.dbLessons} ${r.missing ? "***" : ""}`);
