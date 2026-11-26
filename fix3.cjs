const fs = require('fs');
let c = fs.readFileSync('incoming/gate-ch-depth1.json', 'utf8');

// Fix NPV question - change correct from 1 to 2 (0-indexed: option C is index 2)
c = c.replace(
  /"prompt": "A project requires an initial investment of \$2.0 million. It generates net annual cash flows of \$590,000 for 6 years. The salvage value at the end is \$200,000. Using a discount rate of 8%, what is the net present value \(NPV\) of the project\?"[\s\S]*?"correct": 1,(\s+)"difficulty": 3,/,
  '"prompt": "A project requires an initial investment of $2.0 million. It generates net annual cash flows of $590,000 for 6 years. The salvage value at the end is $200,000. Using a discount rate of 8%, what is the net present value (NPV) of the project?"$1"correct": 2,$1"difficulty": 3,'
);

fs.writeFileSync('incoming/gate-ch-depth1.json', c);
console.log('Fixed NPV');