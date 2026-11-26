const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\ct-sec-plus.json", "utf8"));
const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isC = (l) => l === "correct" || l === "right" || l === "true";
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const rs = q.optionReasons || [];
  if (rs.length !== (q.options || []).length) continue;
  const labels = rs.map((r) => { const mm = String(r).trim().match(LABEL); return mm ? mm[1].toLowerCase() : ""; });
  const marked = labels.map((x, i) => (isC(x) ? i : -1)).filter((i) => i >= 0);
  const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (marked.length === 1 && marked[0] !== key) {
    console.log("LESSON:", l.title);
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options, null, 1));
    console.log("key:", key, "| reason marks:", marked[0]);
    console.log("explanation:", q.explanation);
    rs.forEach((r, i) => console.log(`  [${i}] ${r}`));
  }
}