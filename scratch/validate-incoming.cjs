const fs = require("fs");
const files = ["gate-cs-pyq.json", "upsc-gs1-pyq.json", "jee-main-pyq.json", "neet-ug-pyq.json", "cat-pyq.json"];
let ok = true;
for (const f of files) {
  const p = "C:\\CertForge\\incoming\\" + f;
  let d;
  try { d = JSON.parse(fs.readFileSync(p, "utf8")); } catch (e) { console.log(f, "PARSE ERROR", e.message); ok = false; continue; }
  let q = 0, bad = 0;
  for (const m of d.modules || []) for (const l of m.lessons || []) {
    q += (l.questions || []).length;
    for (const question of l.questions || []) {
      const c = question.correct;
      if (!Number.isInteger(c) || c < 0 || c >= question.options.length) { bad++; console.log(f, "BAD CORRECT:", question.prompt.slice(0, 60)); }
    }
  }
  console.log(f, "| questions:", q, "| bad-correct:", bad);
  if (bad) ok = false;
}
console.log(ok ? "ALL VALID" : "FIXES NEEDED");
