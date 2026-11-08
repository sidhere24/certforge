import fs from 'fs';

const expectedSources = {
  "ITIL5-FDN-d6s2": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5",
  "ITIL5-FDN-d2s1": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154",
  "ITIL5-FDN-d7s1": "https://severnvalleyitsm.com/wp-content/uploads/2026/03/ITIL-5-Foundation-Course-Syllabus.pdf",
  "ITIL5-FDN-d4s1": "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154",
  "ITIL5-FDN-d6s1": "https://www.itil.com/professionals/certifications/ITIL-AI-Governance-Version-5",
  "GCP-ACE-d4s2": "https://cloud.google.com/iam/docs/service-accounts",
  "GCP-ACE-d2s2": "https://cloud.google.com/storage/docs",
  "GCP-ACE-d3s4": "https://cloud.google.com/monitoring/docs",
  "GCP-ACE-d1s1": "https://cloud.google.com/resource-manager/docs/creating-managing-projects",
  "GCP-ACE-d1s2": "https://cloud.google.com/billing/docs",
};

let ok = true;
for (const file of ["C:\\CertForge\\seed\\batches\\itil5-fdn-gap.mjs", "C:\\CertForge\\seed\\batches\\gcp-ace-gap.mjs"]) {
  const code = fs.readFileSync(file, 'utf8').replace(/^export const BATCH =/m, "globalThis.BATCH =");
  eval(code);
  const batch = globalThis.BATCH;
  console.log("=== " + file + " ===");
  let total = 0;
  for (const [key, items] of Object.entries(batch)) {
    total += items.length;
    const pos = {};
    for (const it of items) {
      pos[it.correct] = (pos[it.correct] || 0) + 1;
      const problems = [];
      if (typeof it.prompt !== "string") problems.push("prompt not string");
      if (!Array.isArray(it.options) || it.options.length !== 4) problems.push("options not 4");
      if (typeof it.correct !== "number" || it.correct < 0 || it.correct > 3) problems.push("correct out of range");
      if (typeof it.difficulty !== "number" || it.difficulty < 2 || it.difficulty > 3) problems.push("difficulty not 2-3");
      if (typeof it.explanation !== "string") problems.push("explanation missing");
      if (!Array.isArray(it.optionReasons) || it.optionReasons.length !== 4) problems.push("optionReasons not 4");
      if (it.source !== expectedSources[key]) problems.push("source mismatch");
      for (const r of it.optionReasons || []) {
        if (!/^(Correct|Wrong): /.test(r)) problems.push("reason missing prefix: " + r.slice(0, 40));
      }
      if (problems.length) {
        ok = false;
        console.log("  PROBLEM in", key, ":", problems.join("; "));
      }
    }
    console.log(`  ${key}: ${items.length} questions, correct positions ${JSON.stringify(pos)}`);
  }
  console.log("  TOTAL:", total);
}
console.log(ok ? "ALL VALIDATIONS PASSED" : "VALIDATION FAILURES FOUND");
