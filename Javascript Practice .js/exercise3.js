
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let systemNumber = Math.floor(Math.random() * 10) + 1;

function guessNumber() {
    rl.question("Guess the number (1-10): ", function(input) {
        let userNumber = Number(input);

        if (userNumber < systemNumber) {
            console.log("Too low! Try again.");
            guessNumber();
        } else if (userNumber > systemNumber) {
            console.log("Too high! Try again.");
            guessNumber();
        } else {
            console.log("Correct! You guessed the number.");
            rl.close();
        }
    });
}

guessNumber();
