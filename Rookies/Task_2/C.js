const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');

const n = Number(lines[0].trim());

// Loop through each test case
for (let i = 1; i <= n; i++) {
    const word = lines[i].trim();
     
    if (word.length <= 10) {
        console.log(word);
    } else if (word.length > 10) {
        const firstChar = word[0]; 
        const lastChar = word[word.length - 1]; 
        const middleCount = word.length - 2;
        console.log(`${firstChar}${middleCount}${lastChar}`); 
    }
}
