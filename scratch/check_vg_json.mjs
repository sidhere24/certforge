import fs from 'node:fs';
const vg = JSON.parse(fs.readFileSync('seed/raw/VENDOR_GROUPS.json', 'utf8'));
console.log('VENDOR_GROUPS.json:');
console.log('order:', vg.order);
console.log('vendors:', vg.vendors);
