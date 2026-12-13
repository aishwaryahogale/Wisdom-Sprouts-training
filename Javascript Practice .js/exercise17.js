let num = Number(prompt("Enter a number: "));

let result = "";

for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
        result += i + ", ";
    }
}

result = result.slice(0, -2);

console.log("Divisors of " + num + ": " + result);