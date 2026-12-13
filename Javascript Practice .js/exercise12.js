
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(input) {

    let num = parseInt(input);
    let reverse = 0;
    let sign = num < 0 ? -1 : 1;

    num = Math.abs(num);

    while (num > 0) {

        let digit = num % 10;

        reverse = reverse * 10 + digit;

        num = Math.floor(num / 10);
    }

    reverse = reverse * sign;

    console.log("Reversed number:", reverse);

    rl.close();
});
