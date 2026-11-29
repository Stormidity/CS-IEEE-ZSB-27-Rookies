const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n'); // Read all input lines at once and split them into an array of lines
const t = Number(lines[0].trim());

// Initialize an index to keep track of the current line being processed
let idx = 1;


// Loop through each test case
for (let tc = 0; tc < t; tc++) {
    const n = Number(lines[idx].trim());
    const s = lines[idx + 1].trim(); // Read the string for the current test case

    idx += 2;

    let balloons = 0;
    const solved = new Set(); // Use a Set to keep track of solved characters
    for (const char of s) {
        if(solved.has(char)) {
            balloons += 1;
        } else {
            balloons += 2;
            solved.add(char);
        }
    };
    console.log(balloons);
};
