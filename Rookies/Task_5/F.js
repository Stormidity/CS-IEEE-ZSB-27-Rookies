const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');

let currentWeight = Number(lines[0].trim());
const N = Number(lines[1].trim());
const W = lines[2].trim().split(' ').map(Number);
const Q = Number(lines[3].trim());
const attached = new Array(N + 1).fill(false);
const output = [];

for (let i = 0; i < Q; i++) {
    const p = Number(lines[i + 4].trim());
    if (!attached[p]) {
        currentWeight += W[p - 1];
        attached[p] = true;
    } else {
        currentWeight -= W[p - 1];
        attached[p] = false;
    }
    output.push(currentWeight);
}
console.log(output.join('\n'));