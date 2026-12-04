const fs = require('fs');
const [H, A] = fs.readFileSync('/dev/stdin', 'utf-8').trim().split(' ').map(Number);

console.log(Math.ceil(H / A));