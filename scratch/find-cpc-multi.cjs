const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\cpc-medical-coding.json", "utf8"));
const asksN = (p) => {
  const s = String(p || "");
  const m = s.match(/\b(?:select|choose|pick)\s+(?:the\s+)?(two|three|four|2|3|4)\b/i) || s.match(/\bwhich\s+(two|three)\b/i);
  if (!m) return 0;
  const w = { two: 2, three: 3, four: 4, "2": 2, "3": 3, "4": 4 };
  return w[m[1].toLowerCase()] || 0;
};
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  const n = asksN(q.prompt);
  if (n >= 2) {
    console.log("LESSON:", l.title);
    console.log("asks:", n, "| key:", q.correct, "| correctIndices:", JSON.stringify(q.correctIndices || []));
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options, null, 1));
    (q.optionReasons || []).forEach((r, i) => console.log(`  [${i}] ${r}`));
  }
}