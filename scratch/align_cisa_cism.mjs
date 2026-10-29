import fs from 'node:fs';

const cisaPath = 'seed/courses/cisa.json';
const cisa = JSON.parse(fs.readFileSync(cisaPath, 'utf8'));
cisa.modules[0].title = 'Domain 1: Information Systems Auditing Process (18%)';
fs.writeFileSync(cisaPath, JSON.stringify(cisa, null, 2) + '\n', 'utf8');

const cismPath = 'seed/courses/cism.json';
const cism = JSON.parse(fs.readFileSync(cismPath, 'utf8'));
cism.modules[2].title = '3. Information Security Program Development and Management (33%): Program Development, Control Design and Selection';
cism.modules[3].title = '4. Information Security Incident Management (30%): Incident Management Readiness, Detection and Analysis';
fs.writeFileSync(cismPath, JSON.stringify(cism, null, 2) + '\n', 'utf8');

console.log('Updated CISA and CISM module titles.');
