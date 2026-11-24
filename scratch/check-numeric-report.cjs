const fs = require("fs");
const data = JSON.parse(fs.readFileSync("C:\\CertForge\\scratch\\numeric-contradictions.json", "utf8"));
const mine = ["ssc-cgl", "gate-cs", "gate-me", "gate-ce", "upsc-gs1", "jee-main", "neet-ug", "cat"];
const items = Array.isArray(data) ? data : (data.candidates || data.items || data.contradictions || []);
console.log("report shape:", Array.isArray(data) ? "array" : Object.keys(data).join(", "));
console.log("total reported:", items.length);
const byFile = {};
for (const it of items) {
  const f = it.file || it.course || "";
  byFile[f] = (byFile[f] || 0) + 1;
}
console.log("by file:", JSON.stringify(byFile, null, 1));
const hits = items.filter((it) => mine.some((m) => String(it.file || "").includes(m)));
console.log("hits in my files:", hits.length);
for (const h of hits.slice(0, 10)) console.log(JSON.stringify(h).slice(0, 400));
