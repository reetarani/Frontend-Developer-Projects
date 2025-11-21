let display = document.getElementById("display");
// value to the display
function press(value) {
    display.value += value;
}
// Evaluate the expression
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
// Clear the display
function clearDisplay() {
    display.value = "";
}
// Backspace function
function backspace() {
    display.value = display.value.slice(0, -1);
}

// History feature
