const fs = require('fs');
// Read the input value from standard input
const n = fs.readFileSync(0, 'utf8').trim();

console.log(n.slice(-2));
