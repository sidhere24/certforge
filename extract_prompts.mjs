import fs from 'fs';

const itil = JSON.parse(fs.readFileSync('C:\\CertForge\\seed\\courses\\itil5-fdn.json', 'utf8'));
const gcp = JSON.parse(fs.readFileSync('C:\\CertForge\\seed\\courses\\gcp-ace.json', 'utf8'));

const targets = new Set([
  "ITIL5-FDN-d6s2","ITIL5-FDN-d2s1","ITIL5-FDN-d7s1","ITIL5-FDN-d4s1","ITIL5-FDN-d6s1",
  "GCP-ACE-d4s2","GCP-ACE-d2s2","GCP-ACE-d3s4","GCP-ACE-d1s1","GCP-ACE-d1s2",
]);

function collect(course) {
  const out = {};
  for (const mod of course.modules) {
    for (const les of mod.lessons) {
      if (targets.has(les.source_key)) {
        out[les.source_key] = (les.questions || []).map(q => q.prompt);
      }
    }
  }
  return out;
}

const itilQ = collect(itil);
const gcpQ = collect(gcp);
fs.writeFileSync('C:\\CertForge\\temp_prompts_itil.json', JSON.stringify(itilQ, null, 2));
fs.writeFileSync('C:\\CertForge\\temp_prompts_gcp.json', JSON.stringify(gcpQ, null, 2));
for (const k of Object.keys(itilQ)) console.log("ITIL", k, itilQ[k].length, "questions");
for (const k of Object.keys(gcpQ)) console.log("GCP", k, gcpQ[k].length, "questions");
