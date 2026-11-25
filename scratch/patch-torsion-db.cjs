const { DatabaseSync } = require("node:sqlite");
const fs = require("fs");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db");
const def = JSON.parse(fs.readFileSync("C:\\CertForge\\seed\\courses\\gate-me.json", "utf8"));
let q = null;
for (const m of def.modules || []) for (const l of m.lessons || []) for (const x of l.questions || []) {
  if (String(x.prompt).includes("A shaft of diameter 50 mm transmits a torque")) q = x;
}
if (!q) { console.log("not found in seed"); process.exit(1); }
const row = db.prepare("SELECT id, correct_index FROM questions WHERE prompt = ?").get(q.prompt);
console.log("db row:", JSON.stringify(row));
if (!row) { console.log("not in db"); process.exit(1); }
db.prepare("UPDATE questions SET options = ?, correct_index = ?, explanation = ?, option_reasons = ? WHERE id = ?")
  .run(JSON.stringify(q.options), q.correct, q.explanation, JSON.stringify(q.optionReasons), row.id);
console.log("updated #" + row.id + " to correct_index=" + q.correct + " (option A = 20.4 MPa)");
db.close();