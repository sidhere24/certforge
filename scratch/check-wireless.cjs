const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const courses = db.prepare("SELECT slug, exam_id, title FROM courses WHERE slug LIKE '%ccie%' OR title LIKE '%Wireless%'").all();
console.log("courses:", JSON.stringify(courses, null, 1));
const exams = db.prepare("SELECT id, short_code, name, status FROM exams WHERE short_code LIKE '%CCIE%' OR name LIKE '%Wireless%'").all();
console.log("exams:", JSON.stringify(exams, null, 1));
// Does the wireless file exist and what slug does it carry?
const fs = require("fs");
const p = "C:\\CertForge\\incoming\\ccie-wl-pyq2.json";
if (fs.existsSync(p)) {
  const d = JSON.parse(fs.readFileSync(p, "utf8"));
  console.log("file slug:", d.slug, "| exam:", d.exam, "| title:", d.title);
  console.log("modules:", (d.modules || []).map((m) => m.title).join(" | "));
  const n = (d.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
  console.log("questions:", n);
}