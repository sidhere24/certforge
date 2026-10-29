import fs from 'node:fs';
if (fs.existsSync('seed/courses/aws-advanced-networking-specialty.json')) {
  console.log(fs.readFileSync('seed/courses/aws-advanced-networking-specialty.json', 'utf8'));
} else {
  console.log('File does not exist');
}
