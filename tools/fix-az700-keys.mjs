// Re-key the 36 AZ-700 items whose answer key points away from the answer.
//
// The bank was generated with the rationale and the explanation written for the
// right option while `correct` pointed at a different one. Example:
//
//   Q: what must exist before a service endpoint gives a VM access to storage?
//   A. Dedicated delegated subnet   reason: "A delegated subnet is how service
//                                              endpoints are applied."
//   B. Public IP on the vm          <- keyed
//      reason: "A public IP addresses the frontend not the service data path."
//   E: "Service endpoints use a subnet delegated to the specific Azure service"
//
// Every one of the 36 was read against its explanation and its per-option
// rationales; each entry below names the option the material supports. Items
// whose key was already right, or where no option fits, are left alone.
//
// The mapping is explicit rather than heuristic: the audit's similarity score
// also fires on correct keys when the option words are paraphrased, and
// re-keying on a score would have broken those.
//
// Usage:
//   node tools/fix-az700-keys.mjs            # dry run
//   node tools/fix-az700-keys.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');
const FILE = 'az-700';

// [moduleIndex, lessonIndex, questionIndex, correctIndex, expected option text]
const KEYS = [
  [0, 0, 1, 0, 'Dedicated delegated subnet'],
  [0, 0, 3, 0, 'Set assignment static'],
  [0, 0, 5, 0, 'Delegated to container service'],
  [0, 0, 6, 0, 'Reserve dedicated subnet'],
  [0, 0, 9, 0, 'Contiguous block public space'],
  [0, 0, 10, 0, 'Overlapping ranges cause failures'],
  [0, 0, 11, 0, 'It must be empty first'],
  [0, 0, 13, 0, 'Standard lb or bring your own ip'],
  [0, 1, 1, 0, 'Vnet resolves zone privately'],
  [0, 2, 1, 0, 'Through subnet route table association'],
  [0, 2, 2, 0, 'Route table with forced tunneling'],
  [0, 2, 3, 0, 'Secure path for VPN traffic'],
  [0, 2, 5, 1, 'Azure Virtual Network Manager'],
  [0, 2, 6, 0, 'Azure Network Watcher route table analysis'],
  [0, 2, 7, 0, 'To steer traffic through a network virtual appliance'],
  [0, 2, 9, 1, 'The peer address space is forwarded through the gateway'],
  [0, 2, 10, 0, 'Check the gateway connection status and logs'],
  [0, 2, 11, 0, 'Manual full mesh or hub spoked with explicit peering'],
  [0, 3, 1, 1, 'Network Watcher flow logs'],
  [0, 3, 2, 0, 'Azure Firewall or a Standard DDoS protection plan'],
  [0, 3, 3, 0, 'Microsoft Defender for Cloud Secure Score'],
  [0, 3, 5, 1, 'Azure Monitor for Networks'],
  [0, 3, 6, 0, 'Network Watcher network security group flow logs'],
  [0, 3, 7, 0, 'Azure Network Watcher and Azure Monitor for Networks'],
  [3, 0, 1, 0, 'In the same vnet as the service'],
  [3, 0, 2, 0, 'By subnet or network policy'],
  [3, 0, 3, 0, 'A private endpoint for the consumer'],
  [3, 0, 5, 0, 'A VPN gateway or ExpressRoute circuit'],
  [3, 0, 6, 0, 'Subnet delegation per service'],
  [3, 0, 9, 0, 'Private endpoint for the AI service'],
  [3, 1, 0, 0, 'When service data plane access is needed'],
  [3, 1, 1, 0, 'Service endpoint on a delegated subnet'],
  [3, 1, 3, 0, 'Through the service endpoint policy'],
  [3, 1, 5, 0, 'Service endpoint for the Cosmos DB service'],
  [3, 1, 6, 0, 'The delegated subnet and endpoint policy'],
  [3, 1, 7, 0, 'Private link for full private access'],
];

const full = path.join(ROOT, 'seed', 'courses', `${FILE}.json`);
const data = JSON.parse(fs.readFileSync(full, 'utf8'));

let changed = 0;
const pending = [];
for (const [m, l, i, to, expect] of KEYS) {
  const q = data.modules?.[m]?.lessons?.[l]?.questions?.[i];
  if (!q) { console.log(`  SKIP ${m}/${l}/${i}: no such question`); continue; }
  const option = String((q.options || [])[to] || '');
  if (!option.startsWith(expect.slice(0, 30))) {
    console.log(`  SKIP ${m}/${l}/${i}: option ${to} is "${option.slice(0, 50)}", expected "${expect.slice(0, 40)}"`);
    continue;
  }
  // The database row is written from `pending` even when the seed already holds
  // the new key, so the tool can be re-run after a partial failure.
  pending.push({ m, l, i, to, prompt: q.prompt });
  if (q.correct === to) continue;
  q.correct = to;
  if (q.correctIndices) q.correctIndices = [to];
  changed += 1;
}

if (changed && APPLY) fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`, 'utf8');

const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const course = db.prepare('SELECT id, slug FROM courses WHERE exam_id = ? LIMIT 1').get('AZ-700');
let dbChanged = 0;
if (course) {
  const rows = db.prepare(`
    SELECT q.id, q.prompt
      FROM questions q
      JOIN lessons l ON l.id = q.lesson_id
      JOIN modules m ON m.id = l.module_id
     WHERE m.course_id = ?
  `).all(course.id);
  const byPrompt = new Map(rows.map((r) => [String(r.prompt), r.id]));
  // A single-answer row carries an empty array in correct_indices, which is how
  // every other single-answer row in the database is stored.
  const update = db.prepare("UPDATE questions SET correct_index = ?, correct_indices = '[]' WHERE id = ?");
  db.exec('begin');
  for (const row of pending) {
    const id = byPrompt.get(row.prompt);
    if (!id) continue;
    if (APPLY) update.run(row.to, id);
    dbChanged += 1;
  }
  if (APPLY) db.exec('commit'); else db.exec('rollback');
}

console.log({
  [APPLY ? 'seedRekeyed' : 'seedToRekey']: changed,
  [APPLY ? 'dbRowsRekeyed' : 'dbRowsToRekey']: dbChanged,
  applied: APPLY,
});
