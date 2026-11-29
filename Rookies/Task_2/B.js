const fs = require('fs');
const word = fs.readFileSync(0, 'utf-8').trim();

// Check if the first character is lowercase and the rest are uppercase
const rest = word.slice(1);
const isCapsAccident = rest.toUpperCase() === rest; // Check if the rest of the characters are uppercase

let firstChar;

// If the first character is lowercase and the rest are uppercase, we need to change the case of the first character

if (isCapsAccident) {
   if (word[0] === word[0].toLowerCase()) {
    firstChar = word[0].toUpperCase();
   } else {
    firstChar = word[0].toLowerCase();
   }
   console.log(firstChar + rest.toLowerCase());
} else {
   console.log(word);
};
