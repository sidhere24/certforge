import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The appearance pickers are data-driven: ids come from seed/raw and are
// applied as [data-theme]/[data-accent] selectors or a design stylesheet. An
// id with no CSS is a picker entry that does nothing - a dead button - so the
// contract between the data and the stylesheet is asserted here.
const read = (name) => JSON.parse(fs.readFileSync(`seed/raw/${name}.json`, 'utf8'));
const css = fs.readFileSync('public/styles.css', 'utf8');

const THEMES = read('THEME_PRESETS');
const DESIGNS = read('DESIGN_PRESETS');
const ACCENTS = read('ACCENT_PRESETS');
const AVATARS = read('AVATAR_PRESETS');

test('every theme id has a stylesheet block', () => {
  for (const theme of THEMES) {
    // circadian is resolved to a concrete light/dark theme at request time.
    if (theme.id === 'circadian') continue;
    assert.ok(css.includes(`[data-theme="${theme.id}"]`), `no CSS for theme ${theme.id}`);
  }
});

test('every accent id has a stylesheet block (except the default)', () => {
  for (const accent of ACCENTS) {
    if (accent.id === 'default') continue;
    assert.ok(css.includes(`[data-accent="${accent.id}"]`), `no CSS for accent ${accent.id}`);
  }
});

test('every design id resolves to a stylesheet (studio is the house default)', () => {
  for (const design of DESIGNS) {
    if (design.id === 'studio') continue;
    assert.ok(fs.existsSync(`public/designs/${design.id}.css`), `no design sheet for ${design.id}`);
  }
});

test('every picker entry carries the label its UI prints', () => {
  for (const theme of THEMES) assert.ok(theme.name, `theme ${theme.id} has no name`);
  for (const design of DESIGNS) assert.ok(design.name, `design ${design.id} has no name`);
  for (const accent of ACCENTS) assert.ok(accent.label, `accent ${accent.id} has no label`);
  for (const avatar of AVATARS) assert.ok(avatar.label, `avatar ${avatar.id} has no label`);
});

test('the preset ids are unique', () => {
  for (const list of [THEMES, DESIGNS, ACCENTS, AVATARS]) {
    const ids = list.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `duplicate id in ${ids.join(',')}`);
  }
});
