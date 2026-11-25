
const fs = require('fs');
// Read the input value from standard input then split it into lines
const lines = fs.readFileSync(0, 'utf8').trim().split('\n');

const n = Number(lines[0].trim()); // Read the first line as the number of test cases

let count = 0; // Initialize a counter for the number of test cases that meet the condition

// Loop through each test case
for (let i = 1; i <= n; i++) {
    const [p, v, t] = lines[i].trim().split(' ').map(Number);
    if (p + v + t >= 2) {
        count++;
    }
}
console.log(count); // Print the final count