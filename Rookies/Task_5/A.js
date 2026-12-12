const fs = require('fs');
const s = fs.readFileSync(0, 'utf-8').trim();

let current = 1;
let maxLength = 1;

for (let i = 1; i < s.length; i++) {
    if (s[i] === s[i - 1]) {
        current++;
        if (current > maxLength) {
            maxLength = current;
        }
    } else {
        current = 1;
    }
}

console.log(maxLength);