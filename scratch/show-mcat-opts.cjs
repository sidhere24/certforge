const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\mcat.json", "utf8"));
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (String(q.prompt).includes("Two parents both show the dominant phenotype")) {
    console.log("options:", JSON.stringify(q.options));
    console.log("correct:", q.correct);
    console.log("reasons:", JSON.stringify(q.optionReasons));
  }
}