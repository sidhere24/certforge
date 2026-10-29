import { existsSync } from 'node:fs';
console.log('seed/questions/gh-300.json exists?', existsSync('seed/questions/gh-300.json'));
console.log('seed/questions/gh-900.json exists?', existsSync('seed/questions/gh-900.json'));
console.log('data/questions/ exists?', existsSync('data/questions'));
