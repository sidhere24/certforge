import fs from 'node:fs';

const q = JSON.parse(fs.readFileSync('data/content-queue.json', 'utf8'));
const state = fs.existsSync('data/content-queue-state.json')
  ? JSON.parse(fs.readFileSync('data/content-queue-state.json', 'utf8'))
  : {};

const list = Array.isArray(q) ? q : (q.exams || q.queue || []);
const built = [];
const todo = [];
for (const e of list) {
  const id = e.id || e.exam || e.code;
  const s = state[id] || e.state || e.status || '';
  const isBuilt = /built|done|complete|published/i.test(String(s));
  (isBuilt ? built : todo).push({ id, status: s, name: e.name || '' });
}
console.log(`queue: ${list.length} | built: ${built.length} | to build: ${todo.length}`);
console.log('\nnot built yet:');
for (const t of todo) console.log(`  ${String(t.id).padEnd(16)} ${String(t.status).padEnd(10)} ${t.name.slice(0, 60)}`);
