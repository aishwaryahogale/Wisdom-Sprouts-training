let n = Number(prompt("How many terms?"));

let a = 0;
let b = 1;

let result = "";

for (let i = 1; i <= n; i++) {
    result += a;

    if (i < n) {
        result += ", ";
    }

    let c = a + b;
    a = b;
    b = c;
}

console.log("Fibonacci sequence: " + result);