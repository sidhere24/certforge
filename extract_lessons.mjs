import fs from 'fs';

const targetsITIL = [
  "ITIL5-FDN-d6s2",
  "ITIL5-FDN-d2s1",
  "ITIL5-FDN-d7s1",
  "ITIL5-FDN-d4s1",
  "ITIL5-FDN-d6s1",
];
const targetsGCP = [
  "GCP-ACE-d4s2",
  "GCP-ACE-d2s2",
  "GCP-ACE-d3s4",
  "GCP-ACE-d1s1",
  "GCP-ACE-d1s2",
];

const itil = JSON.parse(fs.readFileSync('C:\\CertForge\\seed\\courses\\itil5-fdn.json', 'utf8'));
const gcp = JSON.parse(fs.readFileSync('C:\\CertForge\\seed\\courses\\gcp-ace.json', 'utf8'));

function collect(course, keys) {
  const out = [];
  for (const mod of course.modules) {
    for (const les of mod.lessons) {
      if (keys.includes(les.source_key)) {
        out.push({
          source_key: les.source_key,
          title: les.title,
          doc_url: les.doc_url,
          doc_label: les.doc_label,
          questions: les.questions ? les.questions.length : 0,
          content: les.content || null,
        });
      }
    }
  }
  return out;
}

const itilLessons = collect(itil, targetsITIL);
const gcpLessons = collect(gcp, targetsGCP);

fs.writeFileSync('C:\\CertForge\\temp_extract_itil.json', JSON.stringify(itilLessons, null, 2));
fs.writeFileSync('C:\\CertForge\\temp_extract_gcp.json', JSON.stringify(gcpLessons, null, 2));

console.log("ITIL found:", itilLessons.map(l => l.source_key + " | " + l.title + " | doc_url: " + l.doc_url + " | questions: " + l.questions + " | contentLen: " + (l.content ? l.content.length : 0)).join('\n  '));
console.log("GCP found:", gcpLessons.map(l => l.source_key + " | " + l.title + " | doc_url: " + l.doc_url + " | questions: " + l.questions + " | contentLen: " + (l.content ? l.content.length : 0)).join('\n  '));
