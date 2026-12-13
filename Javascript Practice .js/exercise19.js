let num = Number(prompt("Enter a number: "));

let original = num;
let temp = num;

let digits = num.toString().length;
let sum = 0;

while (temp > 0) {
    let rem = temp % 10;
    sum += rem ** digits;
    temp = Math.floor(temp / 10);
}

if (sum === original) {
    console.log(original + " is an Armstrong number.");
}
else {
    console.log(original + " is not an Armstrong number.");
}