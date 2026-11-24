const fs = require("fs");
const p = "C:\\CertForge\\seed\\courses\\ct-linux-plus.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("A repository must ignore build art")) continue;
  q.optionReasons = [
    "Correct: .gitignore lists untracked files to ignore; .gitconfig stores settings.",
    "Incorrect: .gitconfig stores user settings. This alternative does not satisfy the specified operational requirement.",
    "Incorrect: .gitattributes defines path attributes. This alternative does not satisfy the specified operational requirement.",
    "Incorrect: README documents the project. This alternative does not satisfy the specified operational requirement.",
  ];
  n++;
}
if (n === 1) {
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  console.log("tidied 1 question in ct-linux-plus");
} else console.log(`matched ${n} - not written`);
