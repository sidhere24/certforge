// Render level check: feed the real practice query result and the shared
// component the same Sable Books two-answer item and assert checkbox markup.
import { practiceQuestionsByIds } from '../src/queries.js';
import { singleQuizForm } from '../src/components.js';

const [q] = practiceQuestionsByIds([100057]);
if (!q) throw new Error('row 100057 not returned by practiceQuestionsByIds');
console.log('row 100057 from practiceQuestionsByIds:');
console.log('  correct_index   =', q.correct_index);
console.log('  correct_indices =', JSON.stringify(q.correct_indices));
console.log('  option_reasons  =', String(q.option_reasons).slice(0, 80) + '...');

const html = singleQuizForm({ action: '/practice/IAPP-CIPP-E', questions: [q] });
const boxes = [...html.matchAll(/name="(q\d+\[\])" value="(\d+)"/g)].map((m) => m[1] + '=' + m[2]);
console.log('  checkboxes      =', boxes.join(', ') || '(none)');
console.log('  radios          =', (html.match(/type="radio"/g) || []).length);
console.log('  "Select N" hint =', /class="pick-hint">Select 2</.test(html));
process.exit(boxes.length === 4 && /class="pick-hint">Select 2</.test(html) ? 0 : 1);
