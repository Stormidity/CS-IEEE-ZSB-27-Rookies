const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');

let [n, k] = lines[0].trim().split(' ').map(Number);
const r = lines[1].trim().split(' ').map(Number);

for (let i = 1; i < r.length; i+= 2) {
    if (k > 0 && r[i] - 1 > r[i - 1] && r[i] - 1 > r[i + 1]) {
        r[i] -= 1;
        k--;
    }
}

console.log(r.join(' '));