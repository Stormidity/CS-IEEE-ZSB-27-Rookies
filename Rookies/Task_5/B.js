const fs = require('fs');
const n = Number(fs.readFileSync(0, 'utf-8').trim());

const total = (n * (n + 1)) / 2;

if (total % 2 !== 0) {
    console.log("NO");
} else {
    let target = total / 2;
    let set1 = [];
    let set2 = [];

    for (let i = n; i > 0; i--) {
        if (target >= i) {
            set1.push(i);
            target -= i;
        } else {
            set2.push(i);
        }
    }
    console.log("YES");
    console.log(set1.length);
    console.log(set1.join(" "));
    console.log(set2.length);
    console.log(set2.join(" "));
}