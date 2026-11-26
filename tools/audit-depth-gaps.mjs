import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT c.slug, c.exam_id, c.title,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.published = 1
`).all();
// Target: 4x exam length where known, else 100 as a working depth target
const TARGETS = { "SSC-CGL-T1": 400, "GATE-CS": 400, "GATE-ME": 400, "GATE-CE": 400, "GATE-EE": 400, "GATE-EC": 400,
  "USMLE-STEP1": 700, "MCAT": 600, "CPA-FAR": 200, "CPA-AUD": 200, "CPA-REG": 200, "NCLEX-PN": 300, "NCLEX-RN": 300,
  "MBE": 500, "LSAT": 300, "CLAT-UG": 400, "CUET-UG": 300, "NMAT": 300, "CAT": 300, "CMA-P1": 300, "FRM-P1": 300,
  "ACAMS-CAMS": 300, "AZ-500": 200, "AP-CSA": 200, "AP-BIO": 200, "AP-CHEM": 200, "AP-PHYS-1": 200, "AP-MACRO": 200,
  "AP-CALC-BC": 200, "GH-300": 150, "GH-FOUNDATIONS": 150, "AWS-ANS": 200, "TEAS": 300, "FINRA-SIE": 200, "CFA-L1": 300 };
const def = 100;
const gaps = rows.map((r) => {
  const t = TARGETS[r.exam_id] || def;
  return { ...r, target: t, gap: Math.max(0, t - r.questions) };
}).filter((r) => r.gap > 0).sort((a, b) => b.gap - a.gap);
console.log("courses below depth target:", gaps.length);
console.log("total questions to add for 4x depth:", gaps.reduce((a, g) => a + g.gap, 0));
console.log("\ntop 20 gaps:");
for (const g of gaps.slice(0, 20)) console.log(`  ${String(g.questions).padStart(4)}q / ${String(g.target).padStart(4)}  gap ${String(g.gap).padStart(4)}  ${g.exam_id} (${g.slug})`);