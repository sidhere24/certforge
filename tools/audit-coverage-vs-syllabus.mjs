// Coverage vs syllabus target, per exam.
// Target = the question count the exam actually asks for, so a mock mirrors the real thing.
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
import fs from "node:fs";

// Targets from the exam contracts where the vendor publishes a count.
const TARGETS = {
  "SSC-CGL-T1": { total: 100, sections: 4, note: "Tier 1: 25 each of Reasoning, GA, Quantitative Aptitude, English" },
  "GATE-CS": { total: 100, sections: 14, note: "~65 technical + 10 aptitude + 5 engineering maths" },
  "GATE-ME": { total: 100, sections: 10 },
  "USMLE-STEP1": { total: 280, sections: 8, note: "8 systems blocks" },
  "CPA-FAR": { total: 66, sections: 8 },
  "CPA-AUD": { total: 66, sections: 7 },
  "CPA-REG": { total: 66, sections: 6 },
  "CMA-P1": { total: 100, sections: 4 },
  "FRM-P1": { total: 100, sections: 4 },
  "NCLEX-PN": { total: 85, sections: 4 },
  "MCAT": { total: 230, sections: 4 },
  "AP-BIO": { total: 60, sections: 4 },
  "AP-CHEM": { total: 60, sections: 4 },
  "AP-PHYS-1": { total: 50, sections: 7 },
  "AP-CALC-BC": { total: 45, sections: 2 },
  "AP-CSA": { total: 40, sections: 10 },
  "AP-MACRO": { total: 60, sections: 6 },
  "ACAMS-CAMS": { total: 120, sections: 6 },
  "MBE": { total: 175, sections: 7 },
  "LSAT": { total: 75, sections: 3 },
  "CLAT-UG": { total: 120, sections: 5 },
  "CUET-UG": { total: 75, sections: 5 },
  "NMAT": { total: 108, sections: 3 },
  "FINRA-SIE": { total: 75, sections: 4 },
  "TEAS": { total: 170, sections: 4 },
};

console.log("exam            have  target   %   sections   verdict");
const rows = [];
for (const [exam, t] of Object.entries(TARGETS)) {
  const row = db.prepare(`
    SELECT COUNT(*) n,
           COUNT(DISTINCT l.id) lessons
    FROM courses c
    LEFT JOIN modules m ON m.course_id = c.id
    LEFT JOIN lessons l ON l.module_id = m.id
    LEFT JOIN questions q ON q.lesson_id = l.id
    WHERE c.exam_id = ?
  `).get(exam);
  const pct = Math.round((row.n / t.total) * 100);
  const per = (row.n / Math.max(t.sections, 1)).toFixed(1);
  const verdict = pct >= 100 ? "complete" : pct >= 60 ? "usable" : pct >= 30 ? "thin" : "placeholder";
  rows.push({ exam, have: row.n, target: t.total, pct, sections: t.sections, per, lessons: row.lessons, verdict });
}
for (const r of rows) {
  console.log(`${r.exam.padEnd(15)} ${String(r.have).padStart(4)}  ${String(r.target).padStart(5)}  ${String(r.pct).padStart(3)}%  ${String(r.sections).padStart(3)} ( ${r.per}/section )   ${r.verdict}`);
}