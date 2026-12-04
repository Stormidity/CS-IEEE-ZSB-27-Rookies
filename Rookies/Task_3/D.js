const fs = require('fs');
let [N, K] = fs.readFileSync('/dev/stdin', 'utf-8').trim().split(' ').map(Number);

console.log(N.toString(K).length);