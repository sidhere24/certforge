// Appearance presets (themes, accents, avatars), loaded from the extracted datasets
// so the pickers always match the source material. No template engine involved.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { escapeHtml } from './util.js';

const RAW = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'seed', 'raw');
const readJson = (name, fallback) => {
  try { return JSON.parse(fs.readFileSync(path.join(RAW, `${name}.json`), 'utf8')); }
  catch { return fallback; }
};

export const THEMES = readJson('THEME_PRESETS', [
  { id: 'studio-light', name: 'Studio', badge: 'Default Light', desc: '', swatches: ['#f8f7f4', '#ffffff', '#4338ca', '#1b1d1a'] },
]);

// The six design directions the user chooses between on their profile. These
// are whole designs - surface, ink, accent, radius, type stack - ported from
// the preview pages, not colour swaps of one fixed layout.
export const DESIGNS = readJson('DESIGN_PRESETS', [
  { id: 'studio', name: 'Studio', tagline: 'The house default.', watchOut: '', swatches: ['#f8f7f4', '#ffffff', '#4338ca'] },
]);
export const DESIGN_IDS = new Set(DESIGNS.map((d) => d.id));
export const DEFAULT_DESIGN = 'studio';
export function normalizeDesign(id) { return DESIGN_IDS.has(id) ? id : DEFAULT_DESIGN; }
export function designs() { return DESIGNS; }

export const ACCENTS = readJson('ACCENT_PRESETS', [
  { id: 'default', label: 'Theme Default', color: 'var(--accent)' },
]);
export const AVATARS = readJson('AVATAR_PRESETS', [
  { id: 'initials', label: 'Graphite', bg: 'from-slate-600 to-slate-800' },
]);

export const THEME_IDS = new Set(THEMES.map((t) => t.id));
export const ACCENT_IDS = new Set(ACCENTS.map((a) => a.id));
export const AVATAR_IDS = new Set(AVATARS.map((a) => a.id));

export const DEFAULT_THEME = 'studio-light';
export const DEFAULT_ACCENT = 'default';
export const DEFAULT_AVATAR = 'initials';

// The browser chrome colour for each theme, so the address bar matches the page
// instead of flashing the wrong colour. Only a plain hex is allowed here — the
// value goes into a meta tag, not a stylesheet.
const THEME_COLORS = {
  'pro': '#f5f6f8',
  'campus': '#f7f5ff',
  'arcade': '#0a0718',
  'balance': '#0a0c11',
  'zen': '#fbfaf7',
  'studio-light': '#f8f7f4',
  'studio-dark': '#16181a',
  'firefox-light': '#f0f0f4',
  'firefox-dark': '#1c1b22',
  'firefox-alpenglow': '#161124',
  'ms-learn-slate': '#0f0f0f',
  'linear-carbon': '#090a0c',
  'nordic-paper': '#e9e5dc',
};

export function themeColor(id) {
  return THEME_COLORS[normalizeTheme(id)] || '#f8f7f4';
}

// Tailwind palette names used by the avatar presets → hex, so we never ship Tailwind.
const TAILWIND = {
  'sky-600': '#0284c7', 'sky-500': '#0ea5e9',
  'blue-800': '#1e40af', 'blue-600': '#2563eb', 'blue-900': '#1e3a8a',
  'indigo-600': '#4f46e5', 'indigo-900': '#312e81',
  'slate-600': '#475569', 'slate-800': '#1e293b',
  'emerald-600': '#059669', 'teal-800': '#115e59',
  'purple-600': '#9333ea', 'purple-900': '#581c87',
  'rose-700': '#be123c',
  'amber-600': '#d97706', 'stone-800': '#292524',
  'violet-600': '#7c3aed',
};

function gradientFromBg(bg) {
  const parts = String(bg || '').split(/\s+/).filter(Boolean);
  const hexes = parts
    .map((p) => p.replace(/^(from|via|to)-/, ''))
    .map((name) => TAILWIND[name])
    .filter(Boolean);
  if (hexes.length < 2) return 'linear-gradient(135deg, #475569, #1e293b)';
  return `linear-gradient(135deg, ${hexes[0]}, ${hexes[hexes.length - 1]})`;
}

export function avatarGradient(avatarId) {
  const preset = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
  return gradientFromBg(preset.bg);
}

export function themes() { return THEMES; }
export function accents() { return ACCENTS; }
export function avatars() { return AVATARS; }

export function normalizeTheme(id) { return THEME_IDS.has(id) ? id : DEFAULT_THEME; }
export function normalizeAccent(id) { return ACCENT_IDS.has(id) ? id : DEFAULT_ACCENT; }
export function normalizeAvatar(id) { return AVATAR_IDS.has(id) ? id : DEFAULT_AVATAR; }

export function initials(nameOrEmail) {
  const value = String(nameOrEmail || '').trim();
  if (!value) return '?';
  const parts = value.replace(/@.*$/, '').split(/[\s._-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return value.slice(0, 2).toUpperCase();
}

// A circular avatar: Google photo if present, otherwise a gradient monogram.
export function avatarHtml(user, { size = '' } = {}) {
  if (!user) return '';
  const cls = `avatar${size ? ` ${size}` : ''}`;
  if (user.avatar_url) {
    return `<span class="${cls}"><img src="${escapeHtml(user.avatar_url)}" alt="" width="32" height="32" referrerpolicy="no-referrer"></span>`;
  }
  const id = normalizeAvatar(user.avatar_id);
  return `<span class="${cls}" style="background:${avatarGradient(id)}" aria-hidden="true">${escapeHtml(initials(user.name || user.email))}</span>`;
}
