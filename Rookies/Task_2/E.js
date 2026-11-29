const fs = require('fs');
const N = Number(fs.readFileSync('/dev/stdin', 'utf-8').trim());

console.log(String.fromCharCode(N));
