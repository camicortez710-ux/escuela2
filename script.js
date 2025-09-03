const calculatorScreen = document.querySelector('.calculator-screen');
const buttons = document.querySelectorAll('button');

let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
  calculatorScreen.value = displayValue;
}

updateDisplay();

function handleOperator(nextOperator) {
  const inputValue = parseFloat(displayValue);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand === null && !isNaN(inputValue)) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = performCalculation[operator](firstOperand, inputValue);

    displayValue = `${parseFloat(result.toFixed(7))}`;
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
}

function handleEquals() {
  if (operator === null || waitingForSecondOperand) {
    return;
  }

  const inputValue = parseFloat(displayValue);
  const result = performCalculation[operator](firstOperand, inputValue);

  displayValue = `${parseFloat(result.toFixed(7))}`;
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

function resetCalculator() {
  displayValue = '0';
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

const performCalculation = {
  '/': (firstOperand, secondOperand) => firstOperand / secondOperand,
  '*': (firstOperand, secondOperand) => firstOperand * secondOperand,
  '+': (firstOperand, secondOperand) => firstOperand + secondOperand,
  '-': (firstOperand, secondOperand) => firstOperand - secondOperand,
};

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const {
      target
    } = event;

    // Check if the clicked element is a button
    if (!target.matches('button')) {
      return;
    }

    // If the button is an operator, equals, or clear, handle that later
    if (target.classList.contains('operator')) {
      handleOperator(target.value);
      updateDisplay();
      return;
    }

    if (target.classList.contains('equals')) {
      handleEquals();
      return;
    }

    if (target.classList.contains('all-clear')) {
      resetCalculator();
      updateDisplay();
      return;
    }

    // Handle number and decimal point buttons
    if (waitingForSecondOperand === true) {
      displayValue = target.value;
      waitingForSecondOperand = false;
    } else {
      // If the current display is '0', replace it with the new digit, otherwise append the digit
      displayValue = displayValue === '0' ? target.value : displayValue + target.value;
    }

    updateDisplay();
  });
});