// Fetch a set of official pages and report only the lines that carry the
// published facts. Used to build the entrance-examination contracts.
//
//   node tools/fetch-blueprints.mjs <list.json>
//
// The list is [{ id, url, patterns: [regex, ...] }]. The output is written to
// the scratch folder so the findings can be read back without re-fetching.
import fs from 'node:fs';

const listFile = process.argv[2];
const outFile = process.argv[3] || 'C:/Users/HP/AppData/Local/Temp/opencode/blueprint-findings.json';
const list = JSON.parse(fs.readFileSync(listFile, 'utf8'));
const findings = {};

const toText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, '\n')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'")
  .replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
  .split('\n').map((l) => l.trim()).filter(Boolean);

for (const item of list) {
  const patterns = item.patterns.map((p) => new RegExp(p, 'i'));
  let record = { url: item.url, status: 0, bytes: 0, lines: [] };
  try {
    const res = await fetch(item.url, {
      headers: {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
        'accept-language': 'en-US,en;q=0.9',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(45000),
    });
    record.status = res.status;
    const html = await res.text();
    record.bytes = html.length;
    const lines = toText(html);
    const seen = new Set();
    for (const line of lines) {
      if (line.length < 15 || line.length > 400) continue;
      if (!patterns.some((p) => p.test(line))) continue;
      if (seen.has(line)) continue;
      seen.add(line);
      record.lines.push(line);
      if (record.lines.length >= 40) break;
    }
    // The tables, where the counts usually are.
    const tables = html.match(/<table[\s\S]*?<\/table>/gi) || [];
    record.tables = tables.slice(0, 4).map((t) => (t.match(/<tr[\s\S]*?<\/tr>/gi) || []).slice(0, 12).map((r) => (r.match(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi) || [])
      .map((c) => c.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).join(' | ')).filter(Boolean));
  } catch (e) {
    record.error = String(e.message || e).slice(0, 140);
  }
  findings[item.id] = record;
  console.log(`${item.id}: status ${record.status} ${record.bytes} bytes, ${record.lines.length} matching lines${record.error ? ` (${record.error})` : ''}`);
  for (const line of record.lines.slice(0, 6)) console.log(`    ${line.slice(0, 190)}`);
}

fs.writeFileSync(outFile, JSON.stringify(findings, null, 2));
console.log(`\nwritten to ${outFile}`);
