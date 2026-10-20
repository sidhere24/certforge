// App-wide settings, persisted in the `meta` table with environment fallbacks.

import crypto from 'node:crypto';

import { meta, setMeta } from './db.js';

export const REGISTRATION_MODES = ['open', 'approval', 'closed'];

export const REGISTRATION_LABELS = {
  open: 'Open — anyone can register and start learning immediately',
  approval: 'Approval queue — new accounts wait for an administrator',
  closed: 'Closed — only administrators can create accounts',
};

// Stored setting wins; otherwise the environment default; otherwise the
// default.
//
// The default used to be "approval", which meant every single sign-up landed
// on a waiting page that only an administrator could move. For a product
// that wants strangers to arrive, find a lesson and start, that is the
// difference between a signup and a bounce. An administrator can still turn
// approval or a closed door back on from the console.
export function getRegistrationMode() {
  const stored = meta('registration_mode');
  if (stored && REGISTRATION_MODES.includes(stored)) return stored;
  const fromEnv = String(process.env.LMS_REGISTRATION || '').toLowerCase();
  if (REGISTRATION_MODES.includes(fromEnv)) return fromEnv;
  return 'open';
}

export function setRegistrationMode(mode) {
  if (!REGISTRATION_MODES.includes(mode)) throw new Error('Unknown registration mode.');
  setMeta('registration_mode', mode);
  return mode;
}

// A stable secret for signing CSRF tokens. Comes from LMS_SECRET when set (so it can
// be shared across instances/restarts), otherwise generated once and persisted.
export function appSecret() {
  if (process.env.LMS_SECRET) return String(process.env.LMS_SECRET);
  let stored = meta('app_secret');
  if (!stored) {
    stored = crypto.randomBytes(32).toString('hex');
    setMeta('app_secret', stored);
  }
  return stored;
}
