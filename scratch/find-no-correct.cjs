const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\ct-linux-plus.json", "utf8"));
const LABEL = /^(correct|incorrect|right|wrong|true|false)\b/i;
const isCorrect = (s) => /^(correct|right|true)\b/i.test(String(s).trim());
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const rs = q.optionReasons || [];
  if (!rs.length) continue;
  const labelled = rs.some((r) => LABEL.test(String(r).trim()));
  const hasCorrect = rs.some((r) => isCorrect(r));
  if (labelled && !hasCorrect) {
    console.log("LESSON:", l.title);
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options));
    console.log("correct:", q.correct);
    rs.forEach((r, i) => console.log(`  [${i}] ${String(r).slice(0, 120)}`));
  }
}
