const fs = require("fs");
const dir = "C:\\CertForge\\seed\\courses";
const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isC = (l) => l === "correct" || l === "right" || l === "true";
const rows = [];
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
  let def; try { def = JSON.parse(fs.readFileSync(`${dir}\\${f}`, "utf8")); } catch { continue; }
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const rs = q.optionReasons || [];
    if (rs.length !== (q.options || []).length) continue;
    const labels = rs.map((r) => { const mm = String(r).trim().match(LABEL); return mm ? mm[1].toLowerCase() : ""; });
    const marked = labels.map((x, i) => (isC(x) ? i : -1)).filter((i) => i >= 0);
    if (marked.length > 1) rows.push({ f, lesson: l.title, q, marked });
  }
}
console.log("questions with more than one correct-labelled reason:", rows.length);
const byFile = {};
for (const r of rows) byFile[r.f] = (byFile[r.f] || 0) + 1;
console.log(JSON.stringify(byFile));
fs.writeFileSync("C:\\CertForge\\scratch\\ambiguous.json", JSON.stringify(rows.map((r) => ({
  file: r.f, lesson: r.lesson, prompt: r.q.prompt, options: r.q.options, correct: r.q.correct,
  marked: r.marked, reasons: r.q.optionReasons, explanation: r.q.explanation,
  hasCorrectIndices: Array.isArray(r.q.correctIndices),
})), null, 1), "utf8");
console.log("written to scratch/ambiguous.json");
