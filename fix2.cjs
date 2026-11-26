const fs = require('fs');
let c = fs.readFileSync('incoming/gate-ch-depth1.json', 'utf8');

// Fix gas absorption column question - change correct from 1 to 2 (0-indexed: option C is index 2)
c = c.replace(
  /"prompt": "A gas absorption column operates with an absorption factor A = L\(mG\) = 1.5. The inlet gas mole fraction is y_in = 0.08 and the outlet gas mole fraction is y_out = 0.008. Assuming the liquid inlet is solute-free, what is the number of overall gas-phase transfer units N_OG required\?"[\s\S]*?"correct": 1,(\s+)"difficulty": 3,/,
  '"prompt": "A gas absorption column operates with an absorption factor A = L/(mG) = 1.5. The inlet gas mole fraction is y_in = 0.08 and the outlet gas mole fraction is y_out = 0.008. Assuming the liquid inlet is solute-free, what is the number of overall gas-phase transfer units N_OG required?"$1"correct": 2,$1"difficulty": 3,'
);

fs.writeFileSync('incoming/gate-ch-depth1.json', c);
console.log('Fixed gas absorption');