const fs = require('fs');
const N = Number(fs.readFileSync('/dev/stdin', 'utf-8').trim());

const A = [];

for (let i = 0; i < N; i++) {
    const row = []; // Initialize an empty array for the current row

    // Generate the values for the current row
    for (let j = 0; j <= i; j++) {
        if (i === j || j === 0) {
            row.push(1);
        } else {
            row.push(A[i - 1][j - 1] + A[i - 1][j]);
        }
    }
    A.push(row); // Add the current row to the array A
    console.log(row.join(' '));
}