const fs = require('fs');
// Read the input value from standard input then split it into lines
const lines = fs.readFileSync(0, 'utf8').trim().split('\n');  

const n = Number(lines[0].trim()); // Read the first line as the number of test cases

// Loop through each test case

for (let i = 1; i <= n; i++) {
    const c = lines[i].trim();
    
    if ("codeforces".includes(c)) {
        console.log("YES");
    } else {
        console.log("NO");
    }
};