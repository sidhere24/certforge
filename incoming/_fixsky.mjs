import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const prompt = 'If SUN is coded as TVO, how is SKY coded?';
const expl = 'Each letter moves one forward: S->T, K->L, Y->Z, so SKY becomes TLZ.';
const r = db.prepare('UPDATE questions SET explanation=? WHERE prompt=?').run(expl, prompt);
console.log('db updated', r.changes);