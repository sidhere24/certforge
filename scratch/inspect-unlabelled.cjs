const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\ai-900.json", "utf8"));
let shown = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const r = q.optionReasons || [];
  const labelled = r.some((x) => /^(correct|right|true|wrong|incorrect|false)\b/i.test(String(x).trim()));
  if (r.length && !labelled && shown < 2) {
    shown++;
    console.log("prompt:", String(q.prompt).slice(0, 90));
    console.log("correct:", q.correct);
    r.forEach((x, i) => console.log(`  [${i}] ${String(x).slice(0, 110)}`));
    console.log("");
  }
}
// How many questions bank-wide have reasons but no labels at all?
const files = fs.readdirSync("C:\\CertForge\\seed\\courses").filter((f) => f.endsWith(".json"));
let total = 0, labelled = 0, unlabelled = 0;
for (const f of files) {
  const d = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\" + f, "utf8"));
  for (const m of d.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const r = q.optionReasons || [];
    if (!r.length) continue;
    total++;
    if (r.some((x) => /^(correct|right|true|wrong|incorrect|false)\b/i.test(String(x).trim()))) labelled++;
    else unlabelled++;
  }
}
console.log(`questions with reasons: ${total} | with at least one label: ${labelled} | unlabelled: ${unlabelled}`);
