const fs = require("fs");
function show(file, probe) {
  const def = JSON.parse(fs.readFileSync(`C:\\CertForge\\seed\\courses\\${file}.json`, "utf8"));
  for (const m of def.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (String(q.prompt).includes(probe)) {
      console.log("=== " + file + " ===");
      console.log("prompt:", q.prompt);
      console.log("options:", JSON.stringify(q.options));
      console.log("correct:", q.correct);
      (q.optionReasons || []).forEach((r, i) => console.log(`  [${i}] ${r}`));
    }
  }
}
show("ssc-cgl", "A train is 250 meters long");
show("cat", "Two pipes can fill a tank");
show("cat", "A train of length 500 m");
show("jee-main", "A ball thrown vertically upward");
