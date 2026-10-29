import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));

let refinedCount = 0;

for (const file of files) {
  const filePath = path.join(DIR, file);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let changed = false;

  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const p = q.prompt || '';
        const key = Array.isArray(q.correctIndices) ? q.correctIndices : (Number.isInteger(q.correct) ? [q.correct] : []);
        if (key.length === 1) {
          let updated = p;
          // "Which three/four/five [anything]...?" -> "Which combination of three/four/five [anything]...?"
          updated = updated.replace(/\bwhich\s+(three|four|five)\s+([a-z]+)\b/gi, 'Which combination of $1 $2');
          // "select/choose/pick two/three/four/five..." -> "select/choose/pick the combination of..."
          updated = updated.replace(/\b(select|choose|pick)\s+(?:the\s+)?(two|three|four|five)\s+([a-z]+)\b/gi, '$1 the combination of $2 $3');
          // "two/three/four/five [statements/answers] are correct" -> "The correct pair/combination of [statements/answers] is:"
          updated = updated.replace(/\b(two|three|four|five)\s+(statements?|answers?|options?|items?)\s+are\s+correct\b/gi, 'The correct combination of $2 is:');

          if (updated !== p) {
            q.prompt = updated;
            changed = true;
            refinedCount++;
          }
        }
      }
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  }
}

console.log('Second pass refined prompt count:', refinedCount);
