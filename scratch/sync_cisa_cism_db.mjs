import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
db.prepare("UPDATE modules SET title = 'Domain 1: Information Systems Auditing Process (18%)' WHERE title LIKE 'Domain 1: Information System Auditing Process%'").run();
db.prepare("UPDATE modules SET title = '3. Information Security Program Development and Management (33%): Program Development, Control Design and Selection' WHERE title LIKE '3. Information Security Program (%'").run();
db.prepare("UPDATE modules SET title = '4. Information Security Incident Management (30%): Incident Management Readiness, Detection and Analysis' WHERE title LIKE '4. Incident Management (%'").run();
db.close();
console.log('Database synced for CISA and CISM module titles.');
