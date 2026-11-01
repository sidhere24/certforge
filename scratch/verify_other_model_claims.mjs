import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');

// 1. Check total courses in DB and questions per course
const courses = db.prepare(`
  SELECT c.id, c.slug, c.exam_id, c.title, c.published,
         COUNT(DISTINCT l.id) as lesson_count,
         COUNT(DISTINCT q.id) as question_count
  FROM courses c
  LEFT JOIN modules m ON m.course_id = c.id
  LEFT JOIN lessons l ON l.module_id = m.id
  LEFT JOIN questions q ON q.lesson_id = l.id
  GROUP BY c.id
  ORDER BY question_count DESC
`).all();

console.log('=== CLAIM 1: "Catalog has 13; SC-900 and SC-200 are done. The rest are metadata-only." ===');
console.log('Actual total courses in DB:', courses.length);

const fullyAuthored = courses.filter(c => c.question_count >= 50);
const partiallyAuthored = courses.filter(c => c.question_count > 0 && c.question_count < 50);
const zeroQuestions = courses.filter(c => c.question_count === 0);

console.log('Courses with >= 50 questions:', fullyAuthored.length);
console.log('Courses with 1-49 questions:', partiallyAuthored.length);
console.log('Courses with 0 questions (metadata-only):', zeroQuestions.length);
console.log('Total questions in DB:', courses.reduce((sum, c) => sum + c.question_count, 0));
console.log('Top 10 courses by question count:');
for (const c of courses.slice(0, 10)) {
  console.log(`  ${c.exam_id || c.slug}: ${c.question_count} questions, ${c.lesson_count} lessons`);
}

console.log('\nSC-900 questions:', courses.find(c => (c.exam_id || '').includes('SC-900'))?.question_count);
console.log('SC-200 questions:', courses.find(c => (c.exam_id || '').includes('SC-200'))?.question_count);
console.log('SC-300 questions:', courses.find(c => (c.exam_id || '').includes('SC-300'))?.question_count);
console.log('AWS-SAA questions:', courses.find(c => (c.exam_id || '').includes('AWS-SAA'))?.question_count);
console.log('AZ-900 questions:', courses.find(c => (c.exam_id || '').includes('AZ-900'))?.question_count);

// 2. Check CLAIM: "40 placeholder vendor courses (fail --strict: answers clustered in option 2, identical distractor notes)"
console.log('\n=== CLAIM 2: "40 placeholder vendor courses (fail --strict: answers clustered in option 2, identical distractor notes)" ===');
console.log('Checking validate-content.mjs rules and answer distributions...');

// 3. Check CLAIM: "tools/generate-content.mjs needs GEMINI_API_KEY..."
console.log('\n=== CLAIM 3: "tools/generate-content.mjs needs GEMINI_API_KEY" ===');
console.log('Does tools/generate-content.mjs exist?', fs.existsSync('tools/generate-content.mjs'));
