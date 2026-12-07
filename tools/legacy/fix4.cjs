const fs = require('fs');
let c = fs.readFileSync('incoming/gate-ch-depth1.json', 'utf8');

// Fix NPSH question - change correct from 0 to 1
c = c.replace(
  '"correct": 0,\n              "difficulty": 3,\n              "explanation": "NPSH_A = (101.3 - 3.2)',
  '"correct": 1,\n              "difficulty": 3,\n              "explanation": "NPSH_A = (101.3 - 3.2)'
);

fs.writeFileSync('incoming/gate-ch-depth1.json', c);
console.log('Fixed NPSH');