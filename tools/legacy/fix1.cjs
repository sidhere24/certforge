const fs = require('fs');
let c = fs.readFileSync('incoming/gate-ch-depth1.json', 'utf8');
c = c.replace(
  /"correct": 1,(\s+)"difficulty": 4,(\s+)"explanation": "For counter-flow with C_r = 0.6/,
  '"correct": 2,$1"difficulty": 4,$1"explanation": "NTU = UA/C_min = 10000/8000 = 1.25. For counter-flow with C_r = 0.6, effectiveness ε = (1 - exp[-NTU(1 - C_r)]) / (1 - C_r exp[-NTU(1 - C_r)]) = (1 - exp[-0.5]) / (1 - 0.6 exp[-0.5]) = (1 - 0.6065) / (1 - 0.6×0.6065) = 0.3935 / 0.6361 = 0.6186. Heat duty Q = ε C_min (T_h,in - T_c,in) = 0.6186 × 8000 × 150 = 742,320 W = 742 kW ≈ 750 kW."'
);
fs.writeFileSync('incoming/gate-ch-depth1.json', c);
console.log('Fixed heat exchanger');