// Write the hand-written exemplar lesson to docs/EXEMPLAR_LESSON.md, so the
// automated rewriter is shown the standard instead of only being told it.
import fs from 'node:fs';

const def = JSON.parse(fs.readFileSync('seed/courses/sc-300.json', 'utf8'));
let lesson = null;
for (const m of def.modules || []) for (const l of m.lessons || []) {
  if (/^1\.1\s+Configure and manage a Microsoft Entra tenant/.test(l.title)) lesson = l;
}
if (!lesson) { console.error('exemplar lesson not found'); process.exit(1); }

const out = `# The exemplar

This is the standard. It was written by hand, after a learner met a version of
it that was three sentences long and defined none of its terms.

It is shown to the writer of every rewritten lesson, and it is the lesson the
teaching gate (\`tools/check-teaching-content.mjs\`) has to pass.

**Lesson:** ${lesson.title}

**Overview:** ${lesson.overview}

---

${lesson.content}

---

**Checklist**

${(lesson.tasks || []).map((t) => `- ${t}`).join('\n')}
`;

fs.writeFileSync('docs/EXEMPLAR_LESSON.md', out);
console.log(`exemplar exported: ${lesson.content.length}c of content, ${(lesson.tasks || []).length} checklist items`);
