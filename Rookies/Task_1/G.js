const fs = require('fs');
// Read the input value from standard input then split it into lines
const lines = fs.readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [H, W] = lines[0].trim().split(' ').map(Number); // Read the first line as two numbers

const pieces = []; // Store the 'o' pieces in an array

for (let r = 1; r <= H; r++) {
    const rowStr = lines[r].trim(); // Read each row of the grid
    for (let c = 0; c < W; c++) {
        if (rowStr[c] === 'o') {
            pieces.push([r, c]); // Save [row, col] whenever 'o' is found
        }
    };
}

const [r1, c1] = pieces[0]; // Get the first 'o' piece's coordinates
const [r2, c2] = pieces[1]; // Get the second 'o' piece's coordinates

console.log(Math.abs(r1 - r2) + Math.abs(c1 - c2)); // Calculate and print the distance
