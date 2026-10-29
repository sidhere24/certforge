import fs from 'node:fs';

const bank = JSON.parse(fs.readFileSync('seed/courses/ai-102.json', 'utf8'));
for (const m of bank.modules) {
  for (const l of m.lessons) {
    if (l.title.includes('2.2 Use Azure OpenAI')) {
      const q = l.questions[10];
      console.log('=== AI-102 2.2 Q11 ===');
      console.log('Prompt:', q.prompt);
      console.log('Options:', q.options);
      console.log('Correct:', q.correct);
      console.log('Explanation:', q.explanation);
      console.log('OptionReasons:', q.optionReasons);
    }
    if (l.title.includes('4.3 Analyze videos')) {
      const q = l.questions[9];
      console.log('\n=== AI-102 4.3 Q10 ===');
      console.log('Prompt:', q.prompt);
      console.log('Options:', q.options);
      console.log('Correct:', q.correct);
      console.log('Explanation:', q.explanation);
      console.log('OptionReasons:', q.optionReasons);
    }
  }
}
