
const display = document.getElementById("display");

// Add values to display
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

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Factorial function
function factorial(n) {

    if (!Number.isInteger(n) || n < 0 || n > 170) {
        throw new Error("Invalid factorial");
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Scientific calculation
function calculate() {

    try {

        let expression = display.value;

        if (
            !expression ||
            !/^[0-9+\-*/%.()!^a-zA-Z ]+$/.test(expression)
        ) {
            throw new Error("Invalid input");
        }

        // Convert pi and e
        expression = expression.replace(/\bpi\b/g, "Math.PI");
        expression = expression.replace(/\be\b/g, "Math.E");

        // Convert trigonometric functions to degree mode
        expression = expression.replace(/\bsin\(/g, "sind(");
        expression = expression.replace(/\bcos\(/g, "cosd(");
        expression = expression.replace(/\btan\(/g, "tand(");

        // Convert other scientific functions
        expression = expression.replace(/\bsqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/\blog\(/g, "Math.log10(");
        expression = expression.replace(/\bln\(/g, "Math.log(");

        // Convert power operator
        expression = expression.replace(/\^/g, "**");

        // Convert factorial
        while (expression.includes("!")) {

            let match = expression.match(/(\d+(?:\.\d+)?)!/);

            if (!match) {
                throw new Error("Invalid factorial");
            }

            let value = factorial(Number(match[1]));

            expression = expression.replace(match[0], value);
        }

        // Degree-based trigonometric functions
        const sind = (x) => Math.sin(x * Math.PI / 180);
        const cosd = (x) => Math.cos(x * Math.PI / 180);
        const tand = (x) => Math.tan(x * Math.PI / 180);

        // Evaluate expression
        let result = Function(
            "sind",
            "cosd",
            "tand",
            '"use strict"; return (' + expression + ')'
        )(sind, cosd, tand);

        if (!Number.isFinite(result)) {
            throw new Error("Math error");
        }

        // Display result
        display.value = Number(result.toPrecision(12));

    }

    catch (error) {
        display.value = "Error";
    }
}


// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and operators
    if (/^[0-9+\-*/().%^!]$/.test(key)) {

        event.preventDefault();
        appendValue(key);

    }

    // Enter key for calculation
    else if (key === "Enter") {

        event.preventDefault();
        calculate();

    }

    // Backspace to delete
    else if (key === "Backspace") {

        event.preventDefault();
        deleteLast();

    }

    // Escape or Delete to clear
    else if (key === "Escape" || key === "Delete") {

        event.preventDefault();
        clearDisplay();

    }

    // Scientific function shortcuts
    else {

        const shortcuts = {
            "s": "sin(",
            "c": "cos(",
            "t": "tan(",
            "q": "sqrt(",
            "g": "log(",
            "n": "ln(",
            "p": "pi",
            "e": "e"
        };

        const shortcut = shortcuts[key.toLowerCase()];

        if (shortcut) {
            event.preventDefault();
            appendValue(shortcut);
        }
    }

});
