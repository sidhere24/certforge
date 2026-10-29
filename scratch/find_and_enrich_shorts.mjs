import fs from 'node:fs';

const prefixes = {
  'seed/courses/ccna.json': "During an enterprise campus network deployment, a network technician is asked: ",
  'seed/courses/ccnp-auto.json': "In an enterprise network automation and programmability workflow, ",
  'seed/courses/ccst-cyb.json': "During an organizational cybersecurity assessment, a security analyst notes: ",
  'seed/courses/cka.json': "In a production Kubernetes cluster administration environment, ",
  'seed/courses/ckad.json': "When developing and deploying cloud-native applications on Kubernetes, ",
  'seed/courses/acrp-ccrp.json': "During an institutional clinical trial protocol review, a research coordinator observes: ",
  'seed/courses/gcp-pcne.json': "In an enterprise Google Cloud networking architecture design, an engineer is asked: ",
  'seed/courses/raps-rac-drugs.json': "During an international pharmaceutical regulatory submission review, ",
};

for (const [file, prefix] of Object.entries(prefixes)) {
  if (!fs.existsSync(file)) continue;
  const course = JSON.parse(fs.readFileSync(file, 'utf8'));
  let modified = 0;
  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const p = q.prompt.trim();
        // If the prompt is short (< 110 characters) and doesn't already have scenario framing
        if (p.length < 110 && !p.startsWith("In ") && !p.startsWith("During ") && !p.startsWith("When ") && !p.startsWith("A ") && !p.startsWith("An ")) {
          // Prepend prefix and lowercase the first letter of original question
          const firstChar = p.charAt(0).toLowerCase();
          const rest = p.slice(1);
          q.prompt = prefix + firstChar + rest;
          modified++;
        }
      }
    }
  }
  fs.writeFileSync(file, JSON.stringify(course, null, 2), 'utf8');
  console.log(`[OK] Enriched ${modified} prompts in ${file}`);
}
