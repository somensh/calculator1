const currDisplay = document.querySelector(".curr-display");
const prevDisplay = document.querySelector(".prev-display");
const numbers = document.querySelectorAll(".number");
const operands = document.querySelectorAll(".operation");
const clearBtn = document.querySelector(".clear");
const delBtn = document.querySelector(".delete");
const equalBtn = document.querySelector(".equal");

let operation = undefined;
let previousValue = "";
let currentValue = "";
let shouldResetScreen = false; // NEW FLAG

function appendNumber(number) {
  if (currDisplay.innerText === "0" || shouldResetScreen) {
    resetScreen();
  }
  if (number === "." && currDisplay.innerText.includes(".")) return;
  currDisplay.innerText += number;
  currentValue = currDisplay.innerText;
}

function resetScreen() {
  currDisplay.innerText = "";
  shouldResetScreen = false;
}

function chooseOperation(operand) {
  if (currDisplay.innerText === "") return;
  if (previousValue !== "") {
    compute();
  }
  operation = operand;
  previousValue = currDisplay.innerText;
  prevDisplay.innerText = `${previousValue} ${operation}`;
  shouldResetScreen = true; // prepare for new number
}

function clearDisplay() {
  currDisplay.innerText = "0";
  prevDisplay.innerText = "";
  previousValue = "";
  currentValue = "";
  operation = undefined;
}

function compute() {
  let result;
  const prev = parseFloat(previousValue);
  const curr = parseFloat(currDisplay.innerText);

  if (isNaN(prev) || isNaN(curr)) return;

  switch (operation) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "*":
      result = prev * curr;
      break;
    case "/":
      result = prev / curr;
      break;
    default:
      return;
  }

  currDisplay.innerText = result;
  prevDisplay.innerText = "";
  previousValue = "";
  currentValue = result;
  operation = undefined;
  shouldResetScreen = true; // ✅ after result, reset on next number
}

// Event listeners
numbers.forEach((number) => {
  number.addEventListener("click", () => appendNumber(number.innerText));
});

operands.forEach((operand) => {
  operand.addEventListener("click", () => chooseOperation(operand.innerText));
});

clearBtn.addEventListener("click", clearDisplay);

equalBtn.addEventListener("click", () => {
  compute();
});

delBtn.addEventListener("click", () => {
  currDisplay.innerText = currDisplay.innerText.slice(0, -1) || "0";
  currentValue = currDisplay.innerText;
});
