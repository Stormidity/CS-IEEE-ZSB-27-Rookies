const fs = require('fs');
let [X, Y] = fs.readFileSync('/dev/stdin', 'utf-8').trim().split(/\s+/).map(Number);

if (X % 5 === 0 && X + 0.5 <= Y) {
    Y -= (X + 0.5);
}

console.log(Y.toFixed(2));