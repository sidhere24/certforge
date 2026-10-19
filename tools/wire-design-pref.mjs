// Wire the six designs into the profile: a `design` column, the prefs
// read/write, the page render, and the settings picker.
//
// The design is the user's choice of direction; the theme and accent stay as
// the colour controls inside it.
import fs from 'node:fs';

const edits = [
  // 1. schema
  {
    file: 'src/db.js',
    from: "  addColumnIfMissing(database, 'user_prefs', 'dashboard_widgets', 'dashboard_widgets TEXT');",
    to: "  addColumnIfMissing(database, 'user_prefs', 'dashboard_widgets', 'dashboard_widgets TEXT');\n" +
        "  // The design direction the user chose (pro, campus, arcade, balance, zen, studio).\n" +
        "  // Saved on the profile so the choice follows the account, not the browser.\n" +
        "  addColumnIfMissing(database, 'user_prefs', 'design', \"design TEXT NOT NULL DEFAULT 'studio'\");",
  },
  // 2. preferences read/write
  {
    file: 'src/queries.js',
    from: `    run(
      \`INSERT INTO user_prefs(user_id, theme, accent, avatar_id, target_days, exam_date, plan_started_at, auto_complete, updated_at)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id) DO UPDATE SET
         theme = excluded.theme, accent = excluded.accent, avatar_id = excluded.avatar_id,
         target_days = excluded.target_days, exam_date = excluded.exam_date,
         plan_started_at = excluded.plan_started_at, auto_complete = excluded.auto_complete,
         updated_at = datetime('now')\`,
      userId, next.theme, next.accent, next.avatar_id, next.target_days,
      next.exam_date, next.plan_started_at, next.auto_complete ? 1 : 0,
    );`,
    to: `    run(
      \`INSERT INTO user_prefs(user_id, theme, accent, avatar_id, design, target_days, exam_date, plan_started_at, auto_complete, updated_at)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(user_id) DO UPDATE SET
         theme = excluded.theme, accent = excluded.accent, avatar_id = excluded.avatar_id,
         design = excluded.design,
         target_days = excluded.target_days, exam_date = excluded.exam_date,
         plan_started_at = excluded.plan_started_at, auto_complete = excluded.auto_complete,
         updated_at = datetime('now')\`,
      userId, next.theme, next.accent, next.avatar_id, next.design, next.target_days,
      next.exam_date, next.plan_started_at, next.auto_complete ? 1 : 0,
    );`,
  },
];

for (const e of edits) {
  let s = fs.readFileSync(e.file, 'utf8');
  if (!s.includes(e.from)) { console.log('MISS in ' + e.file + ' - check the exact text'); continue; }
  s = s.replace(e.from, e.to);
  fs.writeFileSync(e.file, s, 'utf8');
  console.log('patched ' + e.file);
}

// 3. PREF_DEFAULTS needs a design default
let q = fs.readFileSync('src/queries.js', 'utf8');
const dm = /const PREF_DEFAULTS = \{([^}]*)\}/.exec(q);
if (dm && !dm[1].includes('design')) {
  q = q.replace(dm[0], `const PREF_DEFAULTS = {${dm[1]}, design: 'studio' }`);
  fs.writeFileSync('src/queries.js', q, 'utf8');
  console.log('PREF_DEFAULTS: design default added');
}
