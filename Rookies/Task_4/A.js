const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const n = Number(lines[0].trim());

const output = [];

for (let t = 1; t <= n; t++) {
    const x = Number(lines[t].trim());
    let divisors = 0;
    for (let i = 1; i * i <= x; i++) {
        if (x % i === 0) {
            if (i * i === x) {
               divisors += 1;
            } else {
               divisors += 2;
            }
        }       
    }
    output.push(divisors);
}
    

console.log(output.join('\n'));