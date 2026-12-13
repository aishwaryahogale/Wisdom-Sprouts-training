let num = Number(prompt("Enter a number: "));
let fact = 1;
let i = num;

while (i >= 1) {
    fact = fact * i;
    i--;
}

console.log("Factorial of " + num + ": " + fact);

let result = "";
for (let j = num; j >= 1; j--) {
    result += j;
    if (j > 1) {
        result += " * ";
    }
}

console.log(result);