const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const t = Number(lines[0].trim());

for (let tc = 1; tc <= t; tc++) {
    const n = Number(lines[tc].trim());
    console.log(Math.floor(n / 2));
}