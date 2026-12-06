const fs = require('fs');
const X = Number(fs.readFileSync(0, 'utf-8').trim());

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

let ansA = 1, ansB = X;

for (let i = 1; i * i <= X; i++) {
    if (X % i === 0) {
        let a = i;
        let b = X / i;
        if (gcd(i, b) === 1) {
            ansA = i;
            ansB = b;
        }   
    }
}

console.log(`${ansA} ${ansB}`);