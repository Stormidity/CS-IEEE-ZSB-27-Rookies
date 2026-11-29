const fs = require('fs');
const [h1, h2, h3, w1, w2, w3] = fs.readFileSync('/dev/stdin', 'utf-8').trim().split(' ').map(Number);

let ways = 0;

// Iterate through all possible values of a, b, d, and e

for (let a = 1; a <= 28; a++) {
    for (let b = 1; b <= 28; b++) {
        for (let d = 1; d <= 28; d++) {
           for (let e = 1; e <= 28; e++) {
            let c = h1 - a - b;
            let f = h2 - d - e;
            let g = w1 - a - d;
            let h = w2 - b - e;
            let i = w3 - c - f;
            if (c >= 1 && f >= 1 && g >= 1 && h >= 1 && i >= 1 && g + h + i === h3) {

                ways++;
            }
           }
        }
    }
}

console.log(ways);
