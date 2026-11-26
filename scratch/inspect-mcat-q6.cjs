const fs = require("fs");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\mcat.json", "utf8"));
const mod = def.modules[3]; // module 4 (1-based)
console.log("module 4 title:", mod.title);
const lesson = mod.lessons[0];
console.log("lesson 1 title:", lesson.title);
const q = lesson.questions[5]; // question 6 (1-based)
console.log("question 6:");
console.log(JSON.stringify(q, null, 1));