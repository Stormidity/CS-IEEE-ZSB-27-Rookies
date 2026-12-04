const fs = require('fs');
const [a, b] = fs.readFileSync('/dev/stdin', 'utf-8').trim().split(' ').map(Number);

let str1 = String(a).repeat(b);
let str2 = String(b).repeat(a);

// Compare the two strings and print the smaller one
if (str1 <= str2) {
    console.log(str1);
} else {
    console.log(str2);
};
