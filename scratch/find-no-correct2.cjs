const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\ct-linux-plus.json", "utf8"));
// Exact regex from the gate
const LABEL = /^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)/i;
const isCorrect = (l) => l === "correct" || l === "right" || l === "true";
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const rs = q.optionReasons || [];
  if (!rs.length || rs.length !== (q.options || []).length) continue;
  const labels = rs.map((r) => { const mm = String(r).trim().match(LABEL); return mm ? mm[1].toLowerCase() : ""; });
  const marked = labels.map((x, i) => (isCorrect(x) ? i : -1)).filter((i) => i >= 0);
  if (!marked.length && labels.some(Boolean)) {
    n++;
    console.log("prompt:", q.prompt.slice(0, 160));
    console.log("options:", JSON.stringify(q.options));
    console.log("correct:", q.correct, "labels:", JSON.stringify(labels));
    rs.forEach((r, i) => console.log(`  [${i}] ${JSON.stringify(String(r).slice(0, 90))}`));
    console.log("");
  }
}
console.log("flagged:", n);
