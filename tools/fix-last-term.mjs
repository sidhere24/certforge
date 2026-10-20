// Hand-fix the last undefined term.
//
// The model kept defining its own terms instead of the one asked for, and
// "Auto Scaling" was used in the text without being defined. This is the
// exemplar case: when the machine will not do it, the assistant writes it.
import fs from 'node:fs';

const file = 'seed/courses/aws-ccp.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));

const DEF = '**Auto Scaling** - The AWS service that automatically adds or removes compute instances to match demand, so a deployment keeps its performance and its cost in step with the traffic it carries.';

let done = 0;
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (!/^Define methods of deploying and operating in the AWS Cloud/.test(l.title)) continue;
    if (/\*\*Auto Scaling\*\*/i.test(l.content)) { console.log('already defined'); continue; }
    const section = l.content.match(/##\s+key terms[\s\S]*?(?=\n##\s|\n*$)/i);
    if (section) {
      l.content = l.content.replace(section[0], `${section[0].replace(/\s*$/, '')}\n${DEF}\n`);
    } else {
      l.content = `${l.content.replace(/\s+$/, '')}\n\n## Key terms\n${DEF}\n`;
    }
    done += 1;
  }
}
fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n');
console.log(`hand-written definitions added: ${done}`);
