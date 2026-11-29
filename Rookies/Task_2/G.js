const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const q = Number(lines[0].trim());

let idx = 1; // Initialize an index to keep track of the current line being processed

// Loop through each test case
for (let tc = 0; tc < q; tc++) {
    const n = Number(lines[idx].trim());
    const [s, t] = lines[idx + 1].trim().split(' '); // Read the strings for the current test case
    idx += 2;

    const sortedS = s.split('').sort().join('');
    const sortedT = t.split('').sort().join('');
    if (sortedS === sortedT) {
        console.log('YES');
    } else {
        console.log('NO');
    }   
}