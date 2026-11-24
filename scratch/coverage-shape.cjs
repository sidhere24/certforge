const d = require("C:\\CertForge\\docs\\audits\\COVERAGE_PROBE.json");
console.log(typeof d, Array.isArray(d) ? "array len " + d.length : Object.keys(d));
const items = Array.isArray(d) ? d : (d.exams || Object.values(d));
for (const e of items.slice(0, 8)) {
  console.log("exam:", e.exam, "| code:", e.code, "| bankTotal:", e.bankTotal, "| coveragePct:", e.coveragePct, "| hasBlueprint:", e.hasBlueprint);
}
