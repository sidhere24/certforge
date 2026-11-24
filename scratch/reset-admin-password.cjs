// Resets the real-instance admin password for mandavasiddardha@gmail.com.
// Uses the app's own helpers (scrypt hash, password_changed_at, session
// revocation) against C:\CertForge\data\lms.db - the instance on port 3000.
process.env.LMS_DB_PATH = "C:\\CertForge\\data\\lms.db";
const crypto = require("node:crypto");
const { pathToFileURL } = require("node:url");

(async () => {
  const auth = await import(pathToFileURL("C:\\CertForge\\src\\auth.js").href);
  const db = await import(pathToFileURL("C:\\CertForge\\src\\db.js").href);

  const users = db.all("SELECT id, email, name, role, status FROM users WHERE email LIKE ?", "%mandavasiddardha%");
  const user = users.find((u) => u.email.toLowerCase() === "mandavasiddardha@gmail.com");
  if (!user) throw new Error("admin user not found in " + db.DB_PATH);

  // 24 random bytes -> 32-char base64url password, generous against guessing.
  const password = crypto.randomBytes(24).toString("base64url");

  // The app's own reset routine: scrypt hash, password_changed_at = now,
  // DELETE FROM sessions WHERE user_id = ? (a stolen cookie dies on reset).
  auth.setPassword(user.id, password);

  const row = db.get("SELECT password_hash, password_changed_at, role, status FROM users WHERE id = ?", user.id);
  const sessionsLeft = db.all("SELECT COUNT(*) n FROM sessions WHERE user_id = ?", user.id)[0].n;
  const verified = auth.verifyPassword(password, row.password_hash);

  console.log(JSON.stringify({
    email: user.email, id: user.id, role: row.role, status: row.status,
    password_changed_at: row.password_changed_at, sessionsLeft,
    hashScheme: row.password_hash.split("$")[0],
    password,
    verified,
  }, null, 1));
})();
