const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const [n, x] = lines[0].trim().split(' ').map(Number);
const a = lines[1].trim().split(' ').map(Number);

const seen = new Map();

for (let i = 0; i < n; i++) {
    const needed = x - a[i];
    if (seen.has(needed)) {
        console.log(`${seen.get(needed)} ${i + 1}`);
        return;
    }
    seen.set(a[i], i + 1);
}

console.log('IMPOSSIBLE');