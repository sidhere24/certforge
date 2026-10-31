// Resolve the seven "pick two" items whose key holds one option.
//
// Two different faults sit behind the same audit code:
//
//   A. The prompt asks for a pair, and the keyed option is itself the pair
//      ("Soft-Delete AND Purge Protection"). The answer is right and the
//      wording is what misleads, so the prompt says "combination"/"pair".
//   B. The prompt asks for two figures and only one is keyed, although the
//      explanation names two. That one is turned into a real multi-answer
//      item, key [2,3], with both correct rationales written out.
//
// One further item only trips the counter because "hold and wait" splits into
// two phrases; its prompt is reworded so it no longer claims to ask for four
// picks when it wants one set.
//
// Usage:
//   node tools/fix-pick-mismatch-items.mjs            # dry run
//   node tools/fix-pick-mismatch-items.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');

const PROMPT_EDITS = [
  {
    file: 'gate-computer-science-and-information-technology',
    from: 'A review asks which four conditions must all hold for a deadlock to be possible. Which set is right? The examiner expects the computation to be carried out rather than the options scanned. The customer is waiting for it.',
    to: 'A review asks which set of conditions must all hold for a deadlock to be possible. Which set is right? The examiner expects the computation to be carried out rather than the options scanned. The customer is waiting for it.',
  },
  {
    file: 'security-enterprise-admin-suite',
    from: 'A malicious administrator with `Key Vault Administrator` permissions deletes a critical production encryption key and immediately attempts to permanently purge the deleted key. Which two settings MUST be enabled on the Key Vault to prevent permanent loss of the key?',
    to: 'A malicious administrator with `Key Vault Administrator` permissions deletes a critical production encryption key and immediately attempts to permanently purge the deleted key. Which combination of settings MUST be enabled on the Key Vault to prevent permanent loss of the key?',
  },
  {
    file: 'security-enterprise-admin-suite',
    from: 'When deploying Microsoft Entra Password Protection to on-premises Active Directory Domain Services, which two components must be installed on-premises?',
    to: 'When deploying Microsoft Entra Password Protection to on-premises Active Directory Domain Services, which pair of components must be installed on-premises?',
  },
  {
    file: 'security-enterprise-admin-suite',
    from: 'You want to allow contractors on unmanaged personal devices to view SharePoint Online documents in the browser, but block them from downloading sensitive files or copying text out of the browser session in real time. Which two features work together to achieve this?',
    to: 'You want to allow contractors on unmanaged personal devices to view SharePoint Online documents in the browser, but block them from downloading sensitive files or copying text out of the browser session in real time. Which pair of features works together to achieve this?',
  },
  {
    file: 'security-enterprise-admin-suite',
    from: 'You are configuring **Cross-Tenant Synchronization** to automatically provision users from Source Tenant A into Target Tenant B without requiring users to click an email redemption link. Which two checkboxes must be enabled in Cross-Tenant Access Settings between Tenant A and Tenant B?',
    to: 'You are configuring **Cross-Tenant Synchronization** to automatically provision users from Source Tenant A into Target Tenant B without requiring users to click an email redemption link. Which pair of checkboxes must be enabled in Cross-Tenant Access Settings between Tenant A and Tenant B?',
  },
  {
    file: 'security-enterprise-admin-suite',
    from: 'Within Microsoft Security Copilot, which two platform-specific roles exist to manage Security Copilot settings, plugins, and workspace access?',
    to: 'Within Microsoft Security Copilot, which pair of platform-specific roles exists to manage Security Copilot settings, plugins, and workspace access?',
  },
];

// The estimation item: the explanation already names two figures inside the
// bound, so the key must hold both.
const MULTI = {
  file: 'gate-computer-science-and-information-technology',
  prompt: 'An estimation exercise in a design review asks a candidate to bound the number of microseconds in one minute, and the bound has to be within a factor of a hundred of the true value. Which two figures meet that bound?',
  indices: [2, 3],
  reasons: {
    2: 'Correct: 60,000,000 is the true number of microseconds in a minute of sixty seconds.',
    3: 'Correct: 6,000,000 is a tenth of 60,000,000, so it is inside the bound of a factor of a hundred.',
  },
};

const editsByFile = new Map();
for (const edit of PROMPT_EDITS) {
  if (!editsByFile.has(edit.file)) editsByFile.set(edit.file, []);
  editsByFile.get(edit.file).push(edit);
}
if (!editsByFile.has(MULTI.file)) editsByFile.set(MULTI.file, []);

const pending = [];
let seedChanged = 0;

for (const [file, edits] of editsByFile) {
  const full = path.join(ROOT, 'seed', 'courses', `${file}.json`);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  let changed = 0;

  for (const edit of edits) {
    const hits = [];
    for (const m of data.modules || []) {
      for (const l of m.lessons || []) {
        for (const q of l.questions || []) if (q.prompt === edit.from) hits.push(q);
      }
    }
    if (hits.length !== 1) { console.log(`  SKIP ${file}: ${hits.length} matches for ${edit.from.slice(0, 60)}`); continue; }
    hits[0].prompt = edit.to;
    pending.push({ file, from: edit.from, to: edit.to });
    changed += 1;
  }

  if (file === MULTI.file) {
    const hits = [];
    for (const m of data.modules || []) {
      for (const l of m.lessons || []) {
        for (const q of l.questions || []) if (q.prompt === MULTI.prompt) hits.push(q);
      }
    }
    if (hits.length === 1) {
      const q = hits[0];
      q.correctIndices = MULTI.indices;
      q.correct = MULTI.indices[0];
      for (const [idx, text] of Object.entries(MULTI.reasons)) q.optionReasons[Number(idx)] = text;
      // The prompt already says "which two", so it needs no change.
      pending.push({ file, multi: true, prompt: MULTI.prompt, indices: MULTI.indices, reasons: MULTI.reasons });
      changed += 1;
    } else {
      console.log(`  SKIP ${file}: ${hits.length} matches for the estimation item`);
    }
  }

  if (changed) {
    seedChanged += changed;
    if (APPLY) fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }
}

const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
let dbChanged = 0;
db.exec('begin');
for (const row of pending) {
  if (row.multi) {
    const found = db.prepare('SELECT id, option_reasons FROM questions WHERE prompt = ?').all(row.prompt);
    for (const live of found) {
      let reasons = [];
      try { reasons = JSON.parse(live.option_reasons || '[]'); } catch { reasons = []; }
      for (const [idx, text] of Object.entries(row.reasons)) reasons[Number(idx)] = text;
      if (APPLY) {
        db.prepare('UPDATE questions SET correct_index = ?, correct_indices = ?, option_reasons = ? WHERE id = ?')
          .run(row.indices[0], JSON.stringify(row.indices), JSON.stringify(reasons), live.id);
      }
      dbChanged += 1;
    }
    continue;
  }
  const n = db.prepare('SELECT COUNT(*) AS n FROM questions WHERE prompt = ?').get(row.from).n;
  if (!n) continue;
  if (APPLY) db.prepare('UPDATE questions SET prompt = ? WHERE prompt = ?').run(row.to, row.from);
  dbChanged += n;
}
if (APPLY) db.exec('commit'); else db.exec('rollback');

console.log({
  [APPLY ? 'seedItemsRepaired' : 'seedItemsToRepair']: seedChanged,
  [APPLY ? 'dbRowsUpdated' : 'dbRowsToUpdate']: dbChanged,
  applied: APPLY,
});
