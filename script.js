
const display = document.getElementById("display");

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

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

        if (!expression ||
            !/^[0-9+\-*/%.()!^a-zA-Z ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Convert scientific functions
        expression = expression.replace(/\bpi\b/g, "Math.PI");
        expression = expression.replace(/\be\b/g, "Math.E");

        expression = expression.replace(/\bsin\(/g, "Math.sin(");
        expression = expression.replace(/\bcos\(/g, "Math.cos(");
        expression = expression.replace(/\btan\(/g, "Math.tan(");

        expression = expression.replace(/\bsqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/\blog\(/g, "Math.log10(");
        expression = expression.replace(/\bln\(/g, "Math.log(");

        // Convert degrees to radians
        expression = expression.replace(
            /Math\.(sin|cos|tan)\(([^()]*)\)/g,
            "Math.$1(($2)*Math.PI/180)"
        );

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

        // Evaluate expression
        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Math error");
        }

        display.value = Number(result.toPrecision(12));

    } catch (error) {
        display.value = "Error";
    }
}
