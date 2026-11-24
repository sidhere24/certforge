const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\ai-900.json", "utf8"));
const LABEL = /^(incorrect|correct|right|wrong|true|false)\s*[:.\-–—]\s*/i;
const isCorrect = (l) => l === "correct" || l === "right" || l === "true";
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const rs = q.optionReasons || [];
  if (rs.length !== (q.options || []).length) continue;
  const labels = rs.map((r) => { const mm = String(r).trim().match(LABEL); return mm ? mm[1].toLowerCase() : ""; });
  const marked = labels.map((x, i) => (isCorrect(x) ? i : -1)).filter((i) => i >= 0);
  if (!marked.length && labels.some(Boolean)) {
    console.log("LESSON:", l.title);
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options, null, 1));
    console.log("correct:", q.correct, "labels:", JSON.stringify(labels));
    rs.forEach((r, i) => console.log(`  [${i}] ${JSON.stringify(r)}`));
  }
}
