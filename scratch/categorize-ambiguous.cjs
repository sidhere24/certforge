const fs = require("fs");
const rows = JSON.parse(fs.readFileSync("C:\\CertForge\\scratch\\ambiguous.json", "utf8"));
const asksMulti = (p) => /\b(select|choose|pick)\s+(the\s+)?(two|three|four|2|3|4)\b/i.test(p)
  || /\bwhich\s+(two|three)\b/i.test(p)
  || /\(\s*(choose|select)\s+(two|three|2|3)\s*\)/i.test(p);

const cats = { multiWithIndices: 0, asksMultiNoIndices: 0, singleNoAskMulti: 0 };
const bad = [];
for (const r of rows) {
  const multi = asksMulti(r.prompt);
  if (r.hasCorrectIndices && r.correctIndices && r.correctIndices.length > 1) cats.multiWithIndices++;
  else if (multi) { cats.asksMultiNoIndices++; bad.push(r); }
  else { cats.singleNoAskMulti++; bad.push(r); }
}
console.log("categories:", JSON.stringify(cats, null, 1));
console.log(`needing repair: ${bad.length}`);

const byFile = {};
for (const b of bad) byFile[b.file] = (byFile[b.file] || 0) + 1;
const sorted = Object.entries(byFile).sort((a, b) => b[1] - a[1]);
console.log("\nby file (top 20):");
for (const [f, n] of sorted.slice(0, 20)) console.log(`  ${String(n).padStart(3)}  ${f}`);

fs.writeFileSync("C:\\CertForge\\scratch\\ambiguous-bad.json", JSON.stringify(bad, null, 1), "utf8");
console.log("\nwritten scratch/ambiguous-bad.json");

// Sample a few so the shape is visible
console.log("\nsamples:");
for (const b of bad.slice(0, 5)) {
  console.log(`\n[${b.file}] asksMulti=${asksMulti(b.prompt)} key=${b.correct} marked=[${b.marked}]`);
  console.log("  " + String(b.prompt).slice(0, 130));
  b.reasons.forEach((r, i) => console.log(`   ${i === b.correct ? "*" : " "} [${i}] ${String(r).slice(0, 100)}`));
}
