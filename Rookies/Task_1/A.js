
// Read the input value from standard input
const fs = require('fs');
const w = Number(fs.readFileSync(0, 'utf8').trim());

// Check if the weight is greater than 2 and even
if (w > 2 && w % 2 === 0) {
    console.log("YES");
} else {
    console.log("NO");
};
