

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(input) {
    let num = Math.abs(parseInt(input));
    let sum = 0;

    do {
        let digit = num % 10;
        sum = sum + digit;
        num = Math.floor(num / 10);
    } while (num > 0);

    console.log("Sum of digits:", sum);

    rl.close();
});
