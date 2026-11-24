const fs = require("fs");
const path = require("path");
const dir = "C:\\Users\\HP\\.cache\\opencode\\browser-exports\\98f85019fc3cc8e2b0af18a87227a4cad30df35744e84fbf0844cf9b24851390";
function walk(d) {
  let out = [];
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (f.endsWith(".json")) out.push(p);
  }
  return out;
}
for (const file of walk(dir)) {
  console.log("=====", file.slice(-70));
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const audits = data.audits || {};
  for (const id of ["color-contrast", "label-content-name-mismatch", "focus-visible", "link-name"]) {
    const a = audits[id];
    if (!a) continue;
    const items = (a.details && a.details.items) || [];
    console.log(id, "score:", a.score, "count:", items.length);
    for (const it of items.slice(0, 6)) {
      const node = it.node || {};
      console.log("   -", (node.selector || node.html || "").slice(0, 150), "| contrast:", node.contrast || (it.expected && it.expected.join && it.expected.join("/")) || "");
    }
  }
  const cats = data.categories || {};
  console.log("category scores:", Object.entries(cats).map(([k, v]) => k + "=" + v.score).join(", "));
  const failing = data.categories.accessibility ? (data.categories.accessibility.auditRefs || [])
    .filter((r) => (data.audits[r.id] && data.audits[r.id].score !== 1)).map((r) => r.id) : [];
  console.log("a11y failing audits:", failing.join(", "));
}
