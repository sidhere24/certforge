import fs from 'fs';
const path = 'seed/batches/gcp-pcs-gap.mjs';
const mod = await import('./gcp-pcs-gap.mjs');
const B = mod.BATCH;

// reason permutation: newReasons[i] = oldReasons[perm[i]] (reasons were written correct-first)
const REASON_FIX = {
  'GCP-PCS-d4s2': { 3: [3,1,2,0], 5: [1,0,2,3], 6: [1,2,0,3], 7: [1,2,3,0] },
  'GCP-PCS-d5s1': { 1: [1,0,2,3], 2: [1,2,0,3], 3: [1,2,3,0], 5: [1,0,2,3], 6: [1,2,0,3], 7: [1,2,3,0] },
  'GCP-PCS-d1s2': { 1: [1,0,2,3], 3: [1,2,0,3], 4: [1,0,2,3], 7: [1,2,3,0] },
  'GCP-PCS-d1s3': { 1: [1,0,2,3], 2: [1,2,0,3], 3: [1,2,0,3], 5: [1,0,2,3], 6: [1,2,0,3], 7: [1,2,0,3] },
  'GCP-PCS-d1s1': { 1: [1,0,2,3], 2: [1,0,2,3], 5: [1,2,0,3], 6: [2,1,0,3] },
  'GCP-PCS-d1s5': { 2: [1,0,2,3], 3: [1,2,0,3], 4: [1,2,0,3], 5: [1,2,0,3], 6: [1,2,3,0], 7: [1,0,2,3] },
  'GCP-PCS-d2s1': { 1: [1,0,2,3], 2: [1,2,0,3], 3: [1,0,2,3], 4: [1,2,0,3], 5: [1,2,0,3], 7: [2,1,0,3] },
  'GCP-PCS-d2s2': { 1: [1,0,2,3], 3: [1,0,2,3], 5: [1,3,2,0], 6: [1,0,2,3], 7: [1,0,2,3] }
};
// questions whose reasons were already aligned but whose `correct` pointed elsewhere
const CORRECT_FIX = { 'GCP-PCS-d1s1': { 3: 0 }, 'GCP-PCS-d1s5': { 1: 0 } };

for (const [k, map] of Object.entries(REASON_FIX)) {
  for (const [i, perm] of Object.entries(map)) {
    const q = B[k][+i];
    q.optionReasons = perm.map(p => q.optionReasons[p]);
  }
}
for (const [k, map] of Object.entries(CORRECT_FIX)) {
  for (const [i, c] of Object.entries(map)) B[k][+i].correct = c;
}

// validate alignment after fixes
let ok = true;
for (const [k, arr] of Object.entries(B)) {
  const pos = [0,0,0,0];
  arr.forEach((q, i) => {
    if (!q.optionReasons[q.correct].startsWith('Correct:') ||
        q.optionReasons.some((r, j) => j !== q.correct && !r.startsWith('Wrong:'))) {
      ok = false; console.log('STILL MISALIGNED', k, i);
    }
    pos[q.correct]++;
  });
  console.log(k, 'pos=' + pos.join('/'));
}
if (!ok) process.exit(1);

const header = fs.readFileSync(path, 'utf8').split('export const BATCH')[0];
fs.writeFileSync(path, header + 'export const BATCH = ' + JSON.stringify(B, null, 2) + ';\n');
console.log('written');
