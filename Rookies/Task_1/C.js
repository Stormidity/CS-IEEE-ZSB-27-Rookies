const fs = require('fs');
// Read the input value from standard input then split it into lines
const lines = fs.readFileSync(0, 'utf8').trim().split('\n');

const n = Number(lines[0].trim()); // Read the first line as the number of test cases

// Loop through each test case

for (let i = 1; i <= n; i++) {
    const rating = Number(lines[i].trim()); // Read each rating from the subsequent lines
    if (rating >= 1900) {
        console.log("Division 1");
    } else if (rating >= 1600) {
        console.log("Division 2");
    } else if (rating >= 1400) {
        console.log("Division 3");
    } else {
        console.log("Division 4");
    }
};
