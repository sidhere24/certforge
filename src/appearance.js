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

// Circadian theme: light from 07:00–19:00 local time, dark otherwise.
// Reduces eye strain during long study sessions; only applied when the user
// has not chosen a fixed theme (server renders default, client upgrades).
export function circadianTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 19 ? 'studio-light' : 'studio-dark';
}

export function resolveTheme(id) {
  if (!id || id === 'circadian') return circadianTheme();
  return normalizeTheme(id);
}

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
  if (preset && preset.gradient) return preset.gradient;
  return gradientFromBg(preset?.bg);
}

export const AVATAR_SVGS = {
  cyber_sentinel: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="2" fill="#ffffff"/></svg>`,
  cloud_architect: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 12v4M10 14l2-2 2 2"/></svg>`,
  terminal_hacker: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>`,
  ai_scientist: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3.5" fill="#ffffff" stroke="none"/></svg>`,
  devops_runner: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 3.5-2 3.5s2.24-.5 3.5-2c1.8-2.1 4-6 4-6s-3.9 2.2-6 4z"/><path d="m12 15 7-7 1.5 1.5-7 7z"/><circle cx="17.5" cy="6.5" r="2.5" fill="#ffffff"/></svg>`,
  certified_master: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/><polygon points="12 5 13.09 7.26 15.5 7.64 13.75 9.35 14.18 11.77 12 10.6 9.82 11.77 10.25 9.35 8.5 7.64 10.91 7.26 12 5" fill="#ffffff"/></svg>`,
  zen_scholar: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  net_engineer: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/></svg>`,
  stealth_ops: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 11a4 4 0 0 0 8 0M9 9h.01M15 9h.01M7 15h10"/></svg>`,
  quantum_core: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="2.5" fill="#ffffff"/></svg>`,
};

export function themes() { return THEMES; }
export function accents() { return ACCENTS; }
export function avatars() { return AVATARS; }

export function normalizeTheme(id) { return THEME_IDS.has(id) ? id : DEFAULT_THEME; }
export function normalizeAccent(id) { return ACCENT_IDS.has(id) ? id : DEFAULT_ACCENT; }
export function normalizeAvatar(id) { return AVATAR_IDS.has(id) ? id : DEFAULT_AVATAR; }

export const DENSITY_IDS = new Set(['comfortable', 'compact']);
export const DEFAULT_DENSITY = 'comfortable';
export function normalizeDensity(id) { return DENSITY_IDS.has(id) ? id : DEFAULT_DENSITY; }

export const FONT_IDS = new Set(['sans', 'serif', 'readable']);
export const DEFAULT_FONT = 'sans';
export function normalizeFont(id) { return FONT_IDS.has(id) ? id : DEFAULT_FONT; }

export function initials(nameOrEmail) {
  const value = String(nameOrEmail || '').trim();
  if (!value) return '?';
  const parts = value.replace(/@.*$/, '').split(/[\s._-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return value.slice(0, 2).toUpperCase();
}

// A circular avatar: custom image if present, illustrated SVG archetype, or gradient monogram.
export function avatarHtml(user, { size = '' } = {}) {
  if (!user) return '';
  const cls = `avatar${size ? ` ${size}` : ''}`;
  if (user.avatar_url) {
    return `<span class="${cls}"><img src="${escapeHtml(user.avatar_url)}" alt="" width="32" height="32" referrerpolicy="no-referrer"></span>`;
  }
  const id = normalizeAvatar(user.avatar_id);
  const bg = avatarGradient(id);
  const svg = AVATAR_SVGS[id];
  if (svg) {
    return `<span class="${cls} avatar-illustrated" style="background:${bg}" aria-hidden="true">${svg}</span>`;
  }
  return `<span class="${cls}" style="background:${bg}" aria-hidden="true">${escapeHtml(initials(user.name || user.email))}</span>`;
}
