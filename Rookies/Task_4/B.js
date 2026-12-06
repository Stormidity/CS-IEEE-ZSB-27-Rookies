const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const t = Number(lines[0].trim());

for (let tc = 1; tc <= t; tc++) {
    const n = Number(lines[tc].trim());
    let a = 0, b = 0, c = 0;
    for (let i = 2; i * i * i <= n; i++) {
        if (n % i === 0) {
            a = i
            break;
    }
    } 

 if (a > 0) {
        let rem = n / a;
        for (let j = a + 1; j * j <= rem; j++) {
            if (rem % j === 0) {
                b = j;
                break;
            }
        }
            if (b > 0) {
                c = rem / b;
        }
    }

if (c > b) {
    console.log("YES");
    console.log(`${a} ${b} ${c}`);
} else {
    console.log("NO");
};
}