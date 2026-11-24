const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\Users\\HP\\AppData\\Local\\Temp\\opencode\\certforge-lms\\lms.db", { readOnly: true });
const rows = db.prepare("SELECT u.name, u.email, e.course_id, c.slug FROM enrollments e JOIN users u ON u.id=e.user_id JOIN courses c ON c.id=e.course_id WHERE u.email LIKE ?").all("%review-learner%");
console.log("enrollments:", JSON.stringify(rows));
const lessons = db.prepare("SELECT id, course_id, title FROM lessons WHERE id = 2326").all();
console.log("lesson 2326:", JSON.stringify(lessons));
const enrollRow = db.prepare("SELECT * FROM enrollments WHERE user_id = (SELECT id FROM users WHERE email LIKE '%review-learner%')").all();
console.log("enrollments for review-learner:", JSON.stringify(enrollRow));
