const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\Users\\HP\\AppData\\Local\\Temp\\opencode\\certforge-lms\\lms.db", { readOnly: true });
const users = db.prepare("SELECT id, email, name, role, status, created_at FROM users WHERE email LIKE ?").all("%mandavasiddardha%");
console.log("users:", JSON.stringify(users, null, 1));
if (users.length) {
  const cols = db.prepare("SELECT * FROM users LIMIT 1").all()[0];
  console.log("user columns:", Object.keys(cols).join(", "));
}
const admins = db.prepare("SELECT id, email, name, role, status FROM users WHERE role = 'admin'").all();
console.log("admins in sandbox DB:", JSON.stringify(admins, null, 1));
