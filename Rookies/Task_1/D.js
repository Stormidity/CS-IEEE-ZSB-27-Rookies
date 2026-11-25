const fs = require('fs');
// Read the input value from standard input then split it into lines
const lines = fs.readFileSync(0, 'utf8').trim().split('\n');


const n = Number(lines[0].trim()); // Read the first line as the number of test cases

// Loop through each test case
for (let i = 1; i <= n; i++) {
    const [a, b, c] = lines[i].trim().split(' ').map(Number); // Read each pair of numbers from the subsequent lines
    if (a === b + c || b === a + c || c === a + b) {
        console.log("YES");
    } else {
        console.log("NO");
    }
};