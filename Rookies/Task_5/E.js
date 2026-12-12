const fs = require('fs');
const lines = fs.readFileSync(0, 'utf-8').trim().split('\n');
const n = Number(lines[0].trim());
const x = lines[1].trim().split(' ').map(Number);

const stack = [];
const ans = new Array(n);

for (let i = 0; i < n; i++) {
    while (stack.length > 0 && x[stack[stack.length - 1]] >= x[i]) {
        stack.pop();
    }
    ans[i] = stack.length > 0 ? stack[stack.length - 1] + 1 : 0;
    stack.push(i);
}
console.log(ans.join(' '));
