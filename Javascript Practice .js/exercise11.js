
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a string: ", function(input) {

    let vowels = 0;
    let consonants = 0;

    let str = input.toLowerCase();

    for (let i = 0; i < str.length; i++) {

        let ch = str[i];

        if (ch >= 'a' && ch <= 'z') {

            if ("aeiou".includes(ch)) {
                vowels++;
            }
            else {
                consonants++;
            }
        }
    }

    console.log("Vowels:", vowels);
    console.log("Consonants:", consonants);

    rl.close();
});
