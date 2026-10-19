// Does this connection keep serving an old snapshot after another process
// commits a change? node:sqlite has no StatementSync.finalize() on this
// runtime, so an unfinalised statement can leave an implicit read transaction
// open on the connection - and a WAL reader that still holds one keeps seeing
// the data as it was when the transaction began.
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';

const db = new DatabaseSync('data/lms.db');
const read = (label) => {
  const r = db.prepare('SELECT design FROM user_prefs WHERE user_id = 1').get();
  console.log(`${label}: ${r.design}`);
  return r.design;
};

const first = read('read #1 (fresh connection)');
execFileSync(process.execPath, ['tools/dbg-writer.mjs', 'zen'], { stdio: 'inherit' });
const second = read('read #2 (same connection, after an outside commit)');
console.log(second === first
  ? '=> STALE: this connection is still serving its opening snapshot'
  : '=> fresh: the connection sees other processes\' commits');

// The same test on a brand new connection, for comparison.
const db2 = new DatabaseSync('data/lms.db');
const third = db2.prepare('SELECT design FROM user_prefs WHERE user_id = 1').get().design;
console.log(`read #3 (brand new connection): ${third}`);

execFileSync(process.execPath, ['tools/dbg-writer.mjs', 'studio'], { stdio: 'inherit' });
