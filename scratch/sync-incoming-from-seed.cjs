// Copies the corrected question bodies from seed/courses back into the incoming
// authoring files, so the authoring source cannot re-introduce a fixed defect.
const fs = require("fs");

const pairs = [
  ["ssc-cgl-pyq-quant.json", "ssc-cgl", "A train is 250 meters long"],
  ["jee-main-pyq.json", "jee-main", "A ball thrown vertically upward"],
  ["cat-pyq.json", "cat", "Two pipes can fill a tank in 6 hours"],
  ["cat-pyq.json", "cat", "A train of length 500 m"],
];

function findQ(def, probe) {
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (String(q.prompt).includes(probe)) return q;
  }
  return null;
}

for (const [incomingFile, seedSlug, probe] of pairs) {
  const inPath = `C:\\CertForge\\incoming\\${incomingFile}`;
  const inc = JSON.parse(fs.readFileSync(inPath, "utf8"));
  const seed = JSON.parse(fs.readFileSync(`C:\\CertForge\\seed\\courses\\${seedSlug}.json`, "utf8"));
  const good = findQ(seed, probe);
  const bad = findQ(inc, probe);
  if (!good || !bad) { console.log(`!! ${incomingFile} "${probe}": seed=${!!good} incoming=${!!bad}`); continue; }
  bad.options = good.options;
  bad.correct = good.correct;
  bad.optionReasons = good.optionReasons;
  bad.explanation = good.explanation;
  fs.writeFileSync(inPath, JSON.stringify(inc, null, 2) + "\n", "utf8");
  console.log(`synced ${incomingFile} :: ${probe.slice(0, 46)}`);
}
