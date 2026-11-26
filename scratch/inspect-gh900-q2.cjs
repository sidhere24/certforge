const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\gh-900.json", "utf8"));
const mod = def.modules[5]; // module 6 (1-based)
const lesson = mod.lessons[0];
const q = lesson.questions[1]; // question 2
console.log("prompt:", q.prompt);
console.log("options:", JSON.stringify(q.options, null, 1));
console.log("correct:", q.correct);
(q.optionReasons || []).forEach((r, i) => console.log(`  [${i}] ${r}`));