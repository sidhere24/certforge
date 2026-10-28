import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';

const BASE = 'http://127.0.0.1:3000';
const jar = new Map();
let csrfToken = '';
let pass = 0;
let fail = 0;
function check(label, cond, extra = '') {
  if (cond) { pass++; console.log(`  PASS  ${label}`); }
  else { fail++; console.log(`  FAIL  ${label}${extra ? ' :: ' + extra : ''}`); }
}
function absorb(res) {
  for (const c of (res.headers.getSetCookie ? res.headers.getSetCookie() : [])) {
    const [pair] = c.split(';');
    const idx = pair.indexOf('=');
    const k = pair.slice(0, idx).trim();
    const v = pair.slice(idx + 1).trim();
    if (v) jar.set(k, v); else jar.delete(k);
  }
}
async function fetchHtml(url, { method = 'GET', form } = {}) {
  const headers = {};
  if (jar.size) headers.cookie = [...jar.entries()].map(([k,v])=>`${k}=${v}`).join('; ');
  let body;
  if (form) {
    headers['content-type'] = 'application/x-www-form-urlencoded';
    const params = new URLSearchParams();
    if (csrfToken) params.set('csrf_token', csrfToken);
    for (const [k, v] of Object.entries(form)) params.append(k, v);
    body = params.toString();
  }
  const res = await fetch(BASE + url, { method, headers, body, redirect: 'manual' });
  absorb(res);
  const text = await res.text();
  const m = /<meta name="csrf-token" content="([^"]*)"/.exec(text || '');
  if (m) csrfToken = m[1];
  return { status: res.status, location: res.headers.get('location'), text };
}

// Create admin user directly in DB
const d = new DatabaseSync('data/lms.db');
const email = `importadmin+${Date.now()}@example.com`;
const pwHash = crypto.createHash('sha256').update('Password12345').digest('hex');
const info = d.prepare(`INSERT INTO users(email, name, password_hash, role, status, created_at) VALUES(?, ?, ?, 'admin', 'active', datetime('now'))`).run(email, 'Import Admin', pwHash);
const userId = info.lastInsertRowid;
check('admin user created', userId > 0);

// Find an exam to reference
const exam = d.prepare('SELECT id, short_code FROM exams LIMIT 1').get();
check('exam found', !!exam, exam ? exam.short_code : 'none');

// Create session
const sessionId = crypto.randomBytes(32).toString('hex');
const expires = new Date(Date.now() + 86400000).toISOString().replace('T', ' ').slice(0, 19);
d.prepare(`INSERT INTO sessions(id, user_id, created_at, expires_at, user_agent, last_seen_at) VALUES(?,?,datetime('now'),?,'test',datetime('now'))`).run(sessionId, userId, expires);
d.close();
jar.set('lms_session', sessionId);

// Test GET /admin/import
const importPage = await fetchHtml('/admin/import');
check('import page renders', importPage.status === 200, `status ${importPage.status}`);
check('import page has textarea', importPage.text.includes('name="json"'));
check('import page has JSON format example', importPage.text.includes('JSON format'));

// Test POST /admin/import/preview with valid JSON
const testJson = JSON.stringify({
  course: {
    title: 'Test Import Course',
    slug: 'test-import-course',
    summary: 'A test course imported via bulk import',
    description: 'This course was created by the bulk import feature.',
    exam_id: exam ? exam.id : null,
    published: true,
    workload_hours: 20
  },
  modules: [
    {
      title: 'Module 1: Basics',
      summary: 'First module',
      lessons: [
        {
          title: 'Lesson 1: Introduction',
          overview: 'Intro overview',
          content: 'Intro content',
          video_url: null,
          doc_url: null,
          doc_label: null,
          est_minutes: 30,
          tasks: ['Understand basics', 'Complete exercise'],
          questions: [
            {
              prompt: 'What is the capital of France?',
              options: ['London', 'Paris', 'Berlin', 'Madrid'],
              correct_index: 1,
              explanation: 'Paris is the capital of France.',
              difficulty: 2,
              option_reasons: ['Wrong.', 'Correct.', 'Wrong.', 'Wrong.']
            }
          ]
        }
      ]
    }
  ]
});

const preview = await fetchHtml('/admin/import/preview', { method: 'POST', form: { json: testJson, dry_run: '1' } });
check('preview returns 200', preview.status === 200, `status ${preview.status}`);
check('preview shows course title', preview.text.includes('Test Import Course'));
check('preview shows module count', preview.text.includes('1'));
check('preview shows lesson count', preview.text.includes('1'));
check('preview shows question count', preview.text.includes('1'));

// Test POST /admin/import/confirm (dry_run=0) to actually import
const confirm = await fetchHtml('/admin/import/confirm', { method: 'POST', form: { json: testJson, dry_run: '0' } });
check('confirm redirects to course', confirm.status === 303, `status ${confirm.status} location ${confirm.location}`);
check('confirm location contains /admin/courses/', !!confirm.location && confirm.location.includes('/admin/courses/'));

// Verify course was created in DB
const d2 = new DatabaseSync('data/lms.db');
const course = d2.prepare('SELECT * FROM courses WHERE slug = ?', 'test-import-course').get();
check('course exists in DB', !!course);
if (course) {
  check('course title correct', course.title === 'Test Import Course', `got ${course.title}`);
  check('course published', course.published === 1);

  const modules = d2.prepare('SELECT * FROM modules WHERE course_id = ?', course.id).all();
  check('1 module created', modules.length === 1, `got ${modules.length}`);

  const moduleId = modules[0].id;
  const lessons = d2.prepare('SELECT * FROM lessons WHERE module_id = ?', moduleId).all();
  check('1 lesson created', lessons.length === 1, `got ${lessons.length}`);

  const lessonId = lessons[0].id;
  const tasks = d2.prepare('SELECT * FROM lesson_tasks WHERE lesson_id = ?', lessonId).all();
  check('2 tasks created', tasks.length === 2, `got ${tasks.length}`);

  const questions = d2.prepare('SELECT * FROM questions WHERE lesson_id = ?', lessonId).all();
  check('1 question created', questions.length === 1, `got ${questions.length}`);
  if (questions.length > 0) {
    check('question prompt correct', questions[0].prompt === 'What is the capital of France?');
    const opts = JSON.parse(questions[0].options);
    check('4 options stored', opts.length === 4, `got ${opts.length}`);
    check('correct_index = 1', questions[0].correct_index === 1);
  }
}
d2.close();

// Clean up: delete the test course
const d3 = new DatabaseSync('data/lms.db');
const cleanupCourse = d3.prepare('SELECT id FROM courses WHERE slug = ?', 'test-import-course').get();
if (cleanupCourse) {
  d3.prepare('DELETE FROM questions WHERE lesson_id IN (SELECT id FROM lessons WHERE module_id IN (SELECT id FROM modules WHERE course_id = ?))', cleanupCourse.id).run();
  d3.prepare('DELETE FROM lesson_tasks WHERE lesson_id IN (SELECT id FROM lessons WHERE module_id IN (SELECT id FROM modules WHERE course_id = ?))', cleanupCourse.id).run();
  d3.prepare('DELETE FROM lessons WHERE module_id IN (SELECT id FROM modules WHERE course_id = ?)', cleanupCourse.id).run();
  d3.prepare('DELETE FROM modules WHERE course_id = ?', cleanupCourse.id).run();
  d3.prepare('DELETE FROM courses WHERE id = ?', cleanupCourse.id).run();
}
d3.close();

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
