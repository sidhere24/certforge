const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\cpc-medical-coding.json", "utf8"));
let q = null;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const x of l.questions || []) {
  if (String(x.prompt).includes("Which set of components is used to determine the level of a typical office")) q = x;
}
if (!q) { console.log("seed question not found"); process.exit(1); }
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db");
const row = db.prepare("SELECT id, prompt FROM questions WHERE id = 121772").get();
console.log("db row before:", JSON.stringify(row).slice(0, 160));
db.prepare("UPDATE questions SET prompt = ?, options = ?, correct_index = ?, correct_indices = ?, explanation = ?, option_reasons = ? WHERE id = 121772")
  .run(q.prompt, JSON.stringify(q.options), q.correct, "[]", q.explanation, JSON.stringify(q.optionReasons));
console.log("updated #121772: correct_index=" + q.correct + " prompt=" + q.prompt.slice(0, 70));
db.close();