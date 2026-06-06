// Variables

let current = "0";
let previous = "";
let operator = null;
let waitNext = false;
let expression = "";

// Elements

const display = document.getElementById("display");
const exprEl = document.getElementById("expression");


// Update Display

function updateDisplay(val) {

  let value = String(val);

  if (value.length > 12) {
    value = parseFloat(value)
      .toPrecision(9)
      .replace(/\.?0+$/, "");
  }

  display.textContent = value;

  display.classList.toggle(
    "error",
    value === "Error"
  );
}


// Apply Operator

function applyOp(a, op, b) {

  a = parseFloat(a);
  b = parseFloat(b);

  switch (op) {

    case "+":
      return a + b;

    case "−":
      return a - b;

    case "×":
      return a * b;

    case "÷":
      return b === 0 ? "Error" : a / b;

  }

}


// Number Input

function handleNum(n) {

  if (waitNext) {

    current = n;
    waitNext = false;

  } else {

    current = current === "0"
      ? n
      : current + n;

  }

  if (current.length > 16) return;

  updateDisplay(current);

}


// Operator Input

function handleOp(op) {

  if (operator && !waitNext) {

    const result = applyOp(
      previous,
      operator,
      current
    );

    expression =
      `${previous} ${operator} ${current} ${op}`;

    current = String(result);

    updateDisplay(current);

  } else {

    expression = `${current} ${op}`;

  }

  previous = current;
  operator = op;
  waitNext = true;

  exprEl.textContent = expression;

}


// Equals

function handleEquals() {

  if (!operator) return;

  const result = applyOp(
    previous,
    operator,
    current
  );

  exprEl.textContent =
    `${previous} ${operator} ${current} =`;

  current = String(result);

  operator = null;
  waitNext = true;

  updateDisplay(current);

}


// Clear

function handleClear() {

  current = "0";
  previous = "";
  operator = null;
  waitNext = false;
  expression = "";

  updateDisplay("0");

  exprEl.textContent = "";

}


// Decimal

function handleDecimal() {

  if (waitNext) {

    current = "0.";
    waitNext = false;

  } else if (!current.includes(".")) {

    current += ".";

  }

  updateDisplay(current);

}


// Positive / Negative

function handleSign() {

  current = String(
    -parseFloat(current)
  );

  updateDisplay(current);

}


// Percent

function handlePercent() {

  current = String(
    parseFloat(current) / 100
  );

  updateDisplay(current);

}


// Button Events

document.querySelectorAll(".btn").forEach((btn) => {

  btn.addEventListener("click", () => {

    const action = btn.dataset.action;

    if (action === "num") {

      handleNum(btn.dataset.num);

    }

    else if (action === "op") {

      handleOp(btn.dataset.op);

    }

    else if (action === "equals") {

      handleEquals();

    }

    else if (action === "clear") {

      handleClear();

    }

    else if (action === "decimal") {

      handleDecimal();

    }

    else if (action === "sign") {

      handleSign();

    }

    else if (action === "percent") {

      handlePercent();

    }

  });

});


// Keyboard Support

document.addEventListener("keydown", (e) => {

  if (e.key >= "0" && e.key <= "9") {

    handleNum(e.key);

  }

  else if (e.key === "+") {

    handleOp("+");

  }

  else if (e.key === "-") {

    handleOp("−");

  }

  else if (e.key === "*") {

    handleOp("×");

  }

  else if (e.key === "/") {

    e.preventDefault();

    handleOp("÷");

  }

  else if (
    e.key === "Enter" ||
    e.key === "="
  ) {

    handleEquals();

  }

  else if (e.key === "Escape") {

    handleClear();

  }

  else if (e.key === ".") {

    handleDecimal();

  }

  else if (e.key === "Backspace") {

    if (current.length > 1) {

      current = current.slice(0, -1);

      updateDisplay(current);

    } else {

      current = "0";

      updateDisplay("0");

    }

  }

  else if (e.key === "%") {

    handlePercent();

  }

});