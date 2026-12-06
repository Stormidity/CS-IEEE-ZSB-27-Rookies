const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const t = Number(lines[0].trim());

for (let tc = 1; tc <= t; tc++) {
    const n = Number(lines[tc].trim());
    if (n % 2 !== 0) {
        console.log(0);
    } else {
        console.log(Math.floor(n / 4) + 1);
    }
}