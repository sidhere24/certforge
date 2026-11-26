const fs = require("fs");
const p = "C:\\CertForge\\seed\\courses\\cpc-medical-coding.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("Which three components are used to determine the level of a typical office or outpatient E/M service")) continue;
  q.prompt = "Which set of components is used to determine the level of a typical office or outpatient E/M service?";
  q.correct = 3;
  q.correctIndices = [];
  q.optionReasons = [
    "Incorrect: Diagnosis, procedure, and place of service are not the E/M leveling components.",
    "Incorrect: Modifier, code, and fee do not determine an E/M level.",
    "Incorrect: Consent, diagnosis, and discharge are not the components used to level an E/M service.",
    "Correct: History, examination, and medical decision making are the three key components of a typical E/M level.",
  ];
  q.explanation = "The level of a typical office or outpatient E/M service is determined by the history, the examination, and the medical decision making (the 2021 revision emphasises medical decision making or total time).";
  n++;
}
if (n === 1) {
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  console.log("fixed cpc E/M question in seed");
} else console.log(`matched ${n} - not written`);