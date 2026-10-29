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
        // If single select with a combo option
        const key = Array.isArray(q.correctIndices) ? q.correctIndices : (Number.isInteger(q.correct) ? [q.correct] : []);
        if (key.length === 1) {
          let updated = p;
          // "Which two statements ... are correct?" -> "Which pair of statements ... is correct?"
          updated = updated.replace(/\bwhich\s+two\s+statements?\b([^.?]{0,90})\bare\s+(correct|true|right)\b/gi, 'Which pair of statements$1is $2');
          // "Which two ... are correct?" -> "Which pair of ... is correct?"
          updated = updated.replace(/\bwhich\s+two\b([^.?]{0,90})\bare\s+(correct|true|right)\b/gi, 'Which pair of$1is $2');
          // "Which two [nouns] [verb]...?" -> "Which pair of [nouns] [verb]...?"
          updated = updated.replace(/\bwhich\s+two\s+(actions|options|items|features|practices|checks|steps|settings|commands|components|requirements|conditions|capabilities|tools|methods|services|factors|principles|types|resource types)\b/gi, 'Which pair of $1');
          // "Which three [nouns]...?" -> "Which combination of three [nouns]...?"
          updated = updated.replace(/\bwhich\s+three\s+(actions|options|items|features|practices|checks|steps|settings|commands|components|requirements|conditions|capabilities|tools|methods|services|factors|principles|types|resource types)\b/gi, 'Which combination of three $1');
          // "Which two ...?" generic fallback at end of sentence
          updated = updated.replace(/\bwhich\s+two\b/gi, 'which pair of');
          // "(Choose two)" or "(Select two)" when it's a single combo option -> "(Choose the correct pair)"
          updated = updated.replace(/\(\s*(?:choose|select)\s+two\s*\)/gi, '(Choose the correct pair)');
          updated = updated.replace(/\(\s*(?:choose|select)\s+three\s*\)/gi, '(Choose the correct combination)');
          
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

console.log('Refined prompt count:', refinedCount);
