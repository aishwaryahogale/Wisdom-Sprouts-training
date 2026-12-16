
const display = document.getElementById("display");


function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}


function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        if (display.value.trim() === "") {
            return;
        }

  
        if (!/^[0-9+\-*/%.() ]+$/.test(display.value)) {
            throw new Error("Invalid");
        }

        const result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.value = Number(result.toFixed(10)).toString();

    } catch (error) {
        display.value = "Error";
    }
}
