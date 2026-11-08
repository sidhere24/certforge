import fs from 'fs';

const itil = JSON.parse(fs.readFileSync('C:\\CertForge\\temp_extract_itil.json', 'utf8'));
const gcp = JSON.parse(fs.readFileSync('C:\\CertForge\\temp_extract_gcp.json', 'utf8'));

for (const l of itil) {
  fs.writeFileSync(`C:\\CertForge\\temp_${l.source_key}.txt`, `TITLE: ${l.title}\nDOC_URL: ${l.doc_url}\nDOC_LABEL: ${l.doc_label}\nQUESTIONS: ${l.questions}\nCONTENT_LEN: ${l.content ? l.content.length : 0}\n\n===== CONTENT =====\n${l.content || ''}`);
}
for (const l of gcp) {
  fs.writeFileSync(`C:\\CertForge\\temp_${l.source_key}.txt`, `TITLE: ${l.title}\nDOC_URL: ${l.doc_url}\nDOC_LABEL: ${l.doc_label}\nQUESTIONS: ${l.questions}\nCONTENT_LEN: ${l.content ? l.content.length : 0}\n\n===== CONTENT =====\n${l.content || ''}`);
}
console.log("written", itil.length + gcp.length, "files");
