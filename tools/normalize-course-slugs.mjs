// Normalise the internal "slug" of every seed course file so the site gets
// clean URLs. The file NAME is the authority for the canonical slug; the slug
// inside the file is what the database actually uses, and a few of them were
// written doubled (ccnp-ent-ccnp-ent style) when the queue was seeded.
//
// Only rewrites a slug when it is a doubled form of itself or is missing.
// Descriptive slugs that already match the database (az-104-microsoft-azure-
// administrator, aws-cloud-practitioner, sc-300-identity-and-access-...) are
// left exactly as they are.
//
// Usage: node tools/normalize-course-slugs.mjs [--write]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const WRITE = process.argv.includes('--write');

function isDoubled(slug) {
  const p = String(slug).split('-');
  if (p.length < 2) return false;
  const half = p.length / 2;
  if (!Number.isInteger(half)) return false;
  return p.slice(0, half).join('-') === p.slice(half).join('-');
}

let changed = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json')).sort()) {
  const p = path.join(COURSES, f);
  const def = JSON.parse(fs.readFileSync(p, 'utf8'));
  const base = f.replace(/\.json$/, '');
  const current = def.slug;
  let next = current;
  if (!next) next = base;
  else if (isDoubled(next)) next = next.split('-').slice(0, next.split('-').length / 2).join('-');
  if (next === current) continue;
  changed += 1;
  console.log(`  ${f}: "${current}" -> "${next}"`);
  if (WRITE) {
    def.slug = next;
    fs.writeFileSync(p, `${JSON.stringify(def, null, 2)}\n`, 'utf8');
  }
}
console.log(`${changed} slug(s) ${WRITE ? 'rewritten' : 'would change'} (run with --write to apply)`);
