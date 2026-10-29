import fs from 'node:fs';

const bank = JSON.parse(fs.readFileSync('seed/courses/okta-ocp.json', 'utf8'));
for (const m of bank.modules || []) {
  for (const l of m.lessons || []) {
    for (const [qi, q] of (l.questions || []).entries()) {
      if (q.options.some(o => /all of the above/i.test(o))) {
        console.log(`\n=== okta-ocp.json > ${l.title} > Q${qi + 1} ===`);
        console.log('Prompt:', q.prompt);
        console.log('Options:', q.options);
        console.log('Correct:', q.correct);
        console.log('Explanation:', q.explanation);
        console.log('Reasons:', q.optionReasons);
      }
    }
  }
}
