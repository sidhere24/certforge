const fs = require("fs");
const data = JSON.parse(fs.readFileSync("C:\\CertForge\\docs\\audits\\COVERAGE_PROBE.json", "utf8"));
console.log("generated:", data.generated);
console.log("examsAudited:", data.examsAudited, "withBlueprint:", data.examsWithBlueprint, "withoutBlueprint:", data.examsWithoutBlueprint);
const rows = (data.byExam || []).map((e) => ({
  exam: e.exam, code: e.code, name: e.name, vendor: e.vendor,
  bankTotal: e.bankTotal, coveragePct: e.coveragePct, hasBlueprint: e.hasBlueprint,
  gapCount: e.gapCount, thinLessons: (e.thinLessons || []).length,
}));
console.log("\nbyExam entries:", rows.length);
const sorted = rows.slice().sort((a, b) => (a.coveragePct || 0) - (b.coveragePct || 0));
console.log("\nLowest coverage exams:");
for (const r of sorted.slice(0, 25)) console.log(`  ${r.exam}: bankTotal=${r.bankTotal} coverage=${r.coveragePct}% blueprint=${r.hasBlueprint} thinLessons=${r.thinLessons}`);
