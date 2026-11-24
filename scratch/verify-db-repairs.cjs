const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const probes = [
  "Which vmstat column indicates memory swapped in and out",
  "Which command shows block device I/O statistics per device",
  "Which Git command shows changes not yet staged for commit",
  "A tool scores which alerts are most likely",
  "A colleague expects the managed node to evaluate the Jinja2",
];
for (const p of probes) {
  const rows = db.prepare("SELECT id, correct_index, options, option_reasons FROM questions WHERE prompt LIKE ?").all("%" + p + "%");
  console.log(`\n${p.slice(0, 58)} -> ${rows.length} row(s)`);
  for (const r of rows) {
    const opts = JSON.parse(r.options);
    const rs = JSON.parse(r.option_reasons);
    const keyed = opts[r.correct_index];
    const correctReason = rs.find((x) => /^correct\b/i.test(String(x).trim()));
    console.log(`  #${r.id} key=${String.fromCharCode(65 + r.correct_index)}) ${String(keyed).slice(0, 48)}`);
    console.log(`     reasons=${rs.length} | correct-labelled: ${correctReason ? "yes" : "no"}`);
  }
}
