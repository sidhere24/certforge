const fs = require("fs");
const t = fs.readFileSync("C:\\CertForge\\data\\video-search-cache.json", "utf8");
// titles containing SSC CGL (the file is a JSON array or similar; scan for title keys with SSC CGL)
const re = /"title"\s*:\s*"([^"]*SSC CGL[^"]*)"/g;
const hits = [...t.matchAll(re)].map((m) => m[1]);
console.log("SSC CGL video entries:", hits.length);
for (const h of hits.slice(0, 20)) console.log(" -", h);
