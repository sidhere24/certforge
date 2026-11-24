const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const probes = ["A train is 250 meters long", "Two pipes can fill a tank in 6 hours", "A train of length 500 m", "A ball thrown vertically upward with a speed of 20 m/s"];
for (const p of probes) {
  const rows = db.prepare("SELECT q.id, q.correct_index, q.prompt FROM questions q WHERE q.prompt LIKE ?").all(p + "%");
  console.log(`\nprobe: ${p}`);
  for (const r of rows) console.log(`  id=${r.id} correct_index=${r.correct_index} prompt="${r.prompt.slice(0, 90)}"`);
  if (!rows.length) console.log("  (no DB row)");
}
