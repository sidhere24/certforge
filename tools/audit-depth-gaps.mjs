// Depth targets come from the exam contract's item count wherever one is published.
// The old hard-coded table drifted from those contracts and called every target
// "4x", even where the number was only a planning estimate. This audit now reports
// both raw rows and distinct prompts so duplicate padding cannot masquerade as depth.
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const args = new Set(process.argv.slice(2));
const showAll = args.has("--all");
const asJson = args.has("--json");
const strict = args.has("--strict");
const includeUnpublished = args.has("--include-unpublished");

const dataDir = process.env.LMS_DATA_DIR || path.resolve(process.cwd(), "data");
const dbPath = process.env.LMS_DB_PATH || path.join(dataDir, "lms.db");
const db = new DatabaseSync(dbPath, { readOnly: true });

// Only exams without a published item count need a planning target. These are
// kept from the previous table so the worklist stays comparable across runs.
const PLANNING_TARGETS = {
  "SSC-CGL-T1": 400, "USMLE-STEP1": 700, "CLAT-UG": 400, "CUET-UG": 300,
  "CAT": 300, "FINRA-SIE": 200, "GH-300": 150, "GH-FOUNDATIONS": 150,
};
const DEFAULT_PLANNING_TARGET = 100;
const CONTRACT_MULTIPLIER = 4;

// Older per-exam numbers that disagreed with the published item count. Reported
// so the drift is visible rather than silently hidden in a new table.
const SUPERSEDED_TARGETS = {
  "GATE-CS": 400, "GATE-ME": 400, "GATE-CE": 400, "GATE-EE": 400, "GATE-EC": 400,
  "MCAT": 600, "MBE": 500, "LSAT": 300, "NMAT": 300, "CMA-P1": 300, "FRM-P1": 300,
  "ACAMS-CAMS": 300, "AZ-500": 200, "AP-CSA": 200, "AP-BIO": 200, "AP-CHEM": 200,
  "AP-PHYS-1": 200, "AP-MACRO": 200, "AP-CALC-BC": 200, "AWS-ANS": 200, "TEAS": 300,
  "CFA-L1": 300, "NCLEX-PN": 300, "NCLEX-RN": 300,
};

const rows = db.prepare(`
  SELECT c.slug, c.exam_id, c.title, c.published, e.item_count,
    (SELECT COUNT(*) FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = c.id) AS questions,
    (SELECT COUNT(DISTINCT LOWER(TRIM(q.prompt))) FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = c.id) AS unique_questions
  FROM courses c LEFT JOIN exams e ON e.id = c.exam_id
  ${includeUnpublished ? "" : "WHERE c.published = 1"}
`).all();

const contractCataloguePath = path.resolve("seed/raw/EXAM_CONTRACTS.json");
let contractItems = {};
if (fs.existsSync(contractCataloguePath)) {
  const catalogue = JSON.parse(fs.readFileSync(contractCataloguePath, "utf8"));
  for (const [id, entry] of Object.entries(catalogue)) {
    const items = entry?.logistics?.items;
    if (Number.isFinite(items) && items > 0) contractItems[id] = items;
  }
}

const targetFor = (row) => {
  const items = Number.isFinite(row.item_count) && row.item_count > 0
    ? row.item_count
    : contractItems[row.exam_id];
  if (Number.isFinite(items) && items > 0) {
    return { target: items * CONTRACT_MULTIPLIER, source: `contract ${items}x4` };
  }
  const planning = PLANNING_TARGETS[row.exam_id] ?? DEFAULT_PLANNING_TARGET;
  return { target: planning, source: "planning target" };
};

const drift = [];
const gaps = rows.map((row) => {
  const { target, source } = targetFor(row);
  const old = SUPERSEDED_TARGETS[row.exam_id];
  if (source.startsWith("contract") && Number.isFinite(old) && old !== target) {
    drift.push({ exam_id: row.exam_id, slug: row.slug, old, new: target });
  }
  return {
    ...row,
    target,
    source,
    gap: Math.max(0, target - row.unique_questions),
    raw_gap: Math.max(0, target - row.questions),
  };
}).filter((row) => row.gap > 0).sort((a, b) => b.gap - a.gap || a.slug.localeCompare(b.slug));

if (asJson) {
  console.log(JSON.stringify({ gaps, drift }, null, 2));
} else {
  console.log(`database: ${dbPath}`);
  console.log(`courses below depth target: ${gaps.length}`);
  console.log(`distinct prompts to add: ${gaps.reduce((sum, row) => sum + row.gap, 0)}`);
  console.log(`raw question rows to add: ${gaps.reduce((sum, row) => sum + row.raw_gap, 0)}`);
  console.log("target source: contract item count x4 where published, planning target otherwise");
  if (drift.length) {
    console.log(`\nsuperseded targets (old hard-coded value -> contract-derived value): ${drift.length}`);
    for (const row of drift.slice(0, 20)) console.log(`  ${row.exam_id} (${row.slug}): ${row.old} -> ${row.new}`);
    if (drift.length > 20) console.log(`  ... and ${drift.length - 20} more`);
  }
  console.log(`\ntop ${showAll ? gaps.length : Math.min(20, gaps.length)} gaps by distinct prompts:`);
  for (const row of gaps.slice(0, showAll ? gaps.length : 20)) {
    console.log(`  ${String(row.unique_questions).padStart(4)} unique / ${String(row.target).padStart(4)} target  gap ${String(row.gap).padStart(4)}  ${row.exam_id} (${row.slug}) [${row.source}]`);
  }
}

db.close();
if (strict && gaps.length > 0) process.exit(1);
