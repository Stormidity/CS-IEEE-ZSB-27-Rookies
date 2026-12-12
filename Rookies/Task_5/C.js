const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const numbers = lines[1].trim().split(' ');

const distinctNumbers = new Set(numbers);
console.log(distinctNumbers.size);