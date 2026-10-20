// The exam contracts: what each vendor publishes about the shape of its exam.
//
// The file is seed/raw/EXAM_CONTRACTS.json, and the research that fills it is
// in docs/EXAM_CONTRACTS.md. It is read once and kept in memory: the file
// changes a few times a year and the pages read it on every request.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'seed', 'raw', 'EXAM_CONTRACTS.json');

let cache = null;
let loadedAt = 0;
const MAX_AGE_MS = 5 * 60 * 1000;

// The contract for one exam, or null.
export function contractFor(examId) {
  if (!examId) return null;
  const now = Date.now();
  if (!cache || now - loadedAt > MAX_AGE_MS) {
    try {
      cache = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    } catch {
      cache = {};
    }
    loadedAt = now;
  }
  return cache[examId] || null;
}

// Does the exam have multiple-response items, per the vendor's published item
// types?
export function examHasMultipleResponse(exam) {
  const types = (() => {
    try { return JSON.parse(exam?.item_types || '[]').map((t) => String(t).toLowerCase()); } catch { return []; }
  })();
  return types.some((t) => t.includes('multiple response') || t.includes('multiple select'));
}
