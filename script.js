let display = document.getElementById("display");

// Function to add numbers/operators to display
function appendValue(value) {
  display.value += value;
}

// Function to clear all input
function clearDisplay() {
  display.value = "";
}

// Function to delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Function to calculate and show result
function calculate() {
  try {
    // Evaluate the expression inside display
    let result = eval(display.value);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}