const fs = require("fs");
const targets = [
  ["ct-linux-plus", "on-call Lin"],
  ["ct-sec-plus", "A tool scores which alerts are most likely"],
  ["rhce", "A colleague expects the managed node to evaluate the Jinja2"],
];
for (const [slug, probe] of targets) {
  const p = `C:\\CertForge\\seed\\courses\\${slug}.json`;
  const def = JSON.parse(fs.readFileSync(p, "utf8"));
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (!String(q.prompt).includes(probe)) continue;
    console.log(`\n===== ${slug} :: ${l.title} =====`);
    console.log("prompt:", q.prompt);
    console.log("options:", JSON.stringify(q.options, null, 1));
    console.log("correct:", q.correct);
    console.log("explanation:", q.explanation);
    console.log("optionReasons count:", (q.optionReasons || []).length);
    (q.optionReasons || []).forEach((r, i) => console.log(`  [${i}] ${r}`));
  }
}
