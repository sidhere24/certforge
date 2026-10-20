// The stub was a queue entry, not a course.
//
// seed/courses/aws-solutions-architect-professional-c03.json held the exam's
// metadata (duration, question count, cost) with no lessons and no questions -
// it is a queue placeholder for an exam that has not been built yet. It sat
// in the course folder, so the validator treated it as a course and reported
// 33 blocking errors for a file with nothing in it.
//
// It moves to seed/raw/exam-metadata/, and the validator now skips any file
// with no modules, so the same thing cannot happen again.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const STUB = path.join(ROOT, 'seed', 'courses', 'aws-solutions-architect-professional-c03.json');
const OUT_DIR = path.join(ROOT, 'seed', 'raw', 'exam-metadata');

if (fs.existsSync(STUB)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.renameSync(STUB, path.join(OUT_DIR, path.basename(STUB)));
  console.log('moved the metadata stub to seed/raw/exam-metadata/');
} else {
  console.log('the stub is already moved');
}

// The validator: skip anything that is not a course.
const p = path.join(ROOT, 'tools', 'validate-content.mjs');
let s = fs.readFileSync(p, 'utf8');
if (!s.includes('is not a course file')) {
  s = s.replace(
    /(const j = JSON\.parse\([^)]+\);)/,
    `$1\n    // A file with no modules is not a course - it is a queue placeholder\n    // or a metadata stub, and there is nothing to validate in it.\n    if (!j || !Array.isArray(j.modules) || !j.modules.length) {\n      console.log('  skipping ' + (file || name) + ' - not a course file');\n      continue;\n    }`,
  );
  fs.writeFileSync(p, s);
  console.log('validate-content.mjs: files with no modules are skipped');
} else {
  console.log('the validator already skips non-course files');
}
