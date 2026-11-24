const { DatabaseSync } = require("node:sqlite");
const fs = require("fs");
const path = require("path");

function* walk(dir, depth) {
  if (depth > 8) return;
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (!e.isDirectory()) {
      if (e.name.toLowerCase() === "lms.db") yield path.join(dir, e.name);
    } else if (!e.name.startsWith(".")) {
      if (/node_modules|\.git|backups/.test(e.name)) continue;
      yield* walk(path.join(dir, e.name), depth + 1);
    }
  }
}

for (const dir of ["C:\\CertForge", "C:\\Users\\HP\\AppData\\Local\\Temp\\opencode"]) {
  for (const dbPath of walk(dir, 0)) {
    try {
      const db = new DatabaseSync(dbPath, { readOnly: true });
      const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='users'").all();
      if (!tables.length) { db.close(); continue; }
      const users = db.prepare("SELECT id, email, name, role, status FROM users WHERE email LIKE ?").all("%mandavasiddardha%");
      if (users.length) console.log("MATCH in", dbPath, JSON.stringify(users));
      else console.log("no match:", dbPath, "| total users:", db.prepare("SELECT COUNT(*) n FROM users").get().n);
      db.close();
    } catch (e) {
      console.log("skip", dbPath, e.message);
    }
  }
}
console.log("scan done");
