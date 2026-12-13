
function printZigZag(n) {
    let width = 4 * n - 5;
    let center = 2 * n - 3;

    for (let i = 0; i < n; i++) {
        let row = "";

        let positions = [
            center - (n - 1 + i),
            center + (n - 1 + i),
            center - (n - 1 - i),
            center + (n - 1 - i)
        ];

        for (let j = 0; j < width; j++) {
            if (positions.includes(j)) {
                row += "*";
            } else {
                row += " ";
            }
        }

        console.log(row);
    }
}

printZigZag(5);
