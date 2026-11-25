const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const p = "C:\\CertForge\\seed\\courses\\cat.json";
const def = JSON.parse(fs.readFileSync(p, "utf8"));
let n = 0;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
  if (!String(q.prompt).includes("The average of 6 numbers is 45")) continue;
  q.explanation = "Total = 6 x 45 = 270. Removing 30 and 60 leaves 270 - 90 = 180. Average of the remaining four = 180 / 4 = 45, so the average is unchanged.";
  q.optionReasons = [
    "Correct: (270 - 90) / 4 = 180 / 4 = 45.",
    "Incorrect: 42 would need a remaining total of 168.",
    "Incorrect: 48 would need a remaining total of 192.",
    "Incorrect: 40 would need a remaining total of 160.",
  ];
  n++;
}
if (n === 1) {
  fs.writeFileSync(p, JSON.stringify(def, null, 2) + "\n", "utf8");
  const db = new DatabaseSync("C:\\CertForge\\data\\lms.db");
  const row = db.prepare("SELECT id FROM questions WHERE prompt LIKE ?").get("%The average of 6 numbers is 45%");
  if (row) db.prepare("UPDATE questions SET explanation = ?, option_reasons = ? WHERE id = ?")
    .run(q0(def), JSON.stringify(q0r(def)), row.id);
  function q0(d) { for (const m of d.modules || []) for (const l of m.lessons || []) for (const x of l.questions || []) if (String(x.prompt).includes("The average of 6 numbers is 45")) return x.explanation; }
  function q0r(d) { for (const m of d.modules || []) for (const l of m.lessons || []) for (const x of l.questions || []) if (String(x.prompt).includes("The average of 6 numbers is 45")) return x.optionReasons; }
  db.close();
  console.log("fixed cat explanation in seed and db");
} else console.log(`matched ${n} - not written`);