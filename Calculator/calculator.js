$(document).ready(function () {
  let currentInput = "";   // user abhi jo number likh raha hai
  let expression = "";     // poora expression jaise "12+3"
  let displayResult = "";  // calculation ka result
  let lastExpression = ""; // last expression repeat ke liye

  // Display Update Function
  function updateDisplay() {
    // Agar result hai to wo dikhaye, warna input, aur default 0
    $("#display").val(displayResult || currentInput);
    $("#roundDisplay").text(expression + currentInput);
  }


  function formatNumber(num) {
  if (isNaN(num)) return num;

  // 18 digits tak round calculator jaisa
  let rounded = Number.parseFloat(num.toPrecision(18));

  // String me convert karke  zeros aur dot hatao
  return rounded.toString().replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "");
}




  // Disable/Enable Buttons
  function disableButtons() {
    // Zero division par operator, number, decimal, percent, equals disable
    $(".operator, .btn, .decimal, #percent, #equals").prop("disabled", true);
    $("#clear").prop("disabled", false); // clear hamesha active
  }
  function enableButtons() {
    $("button").prop("disabled", false); // sab enable
  }

  // Expression Evaluate Function
  function evaluateExpression(expr) {
    // Divide by zero check
    if (/\/0+(\.0+)?([^\d.]|$)/.test(expr)) {
      disableButtons(); // error par buttons disable
      return "Cannot divide by zero";
    }
    return eval(expr); // safe eval kyunki sirf calculator input hi allow hai
  }


  // Number Buttons (Click + Keyboard)
  $(".btn").on("click", function () {
    currentInput += $(this).val();
    if (displayResult === "Cannot divide by zero") {
      $("#display").val(displayResult);
      disableButtons();
    } else {
      updateDisplay();
    }
  });

  // Keyboard support for numbers
  $(document).on("keydown", function (e) {
    if (!isNaN(e.key)) { // agar number key hai
      currentInput += e.key;
      updateDisplay();
    }
  });

  // Operator Buttons Click + Keyboard
  $(".operator").on("click", function () {
    handleOperator($(this).val());
  });

  $(document).on("keydown", function (e) {
    if (["+", "-", "*", "/"].includes(e.key)) {
      handleOperator(e.key);
    }
  });

  // Operator logic ko ek hi function me rakha
  function handleOperator(op) {
    if (currentInput === "" && expression === "" && displayResult === "") return;

    if (expression === "" && currentInput !== "") {
      expression = currentInput + op;
      currentInput = "";
      updateDisplay();
      return;
    }

    if (/[\+\-\*\/]$/.test(expression) && currentInput === "") {
      const lastOp = expression.slice(-1);
      if (lastOp !== op) {
        expression = expression.slice(0, -1) + op;
        updateDisplay();
      }
      return;
    }

    if (currentInput !== "") {
      expression += currentInput;
      displayResult = evaluateExpression(expression);
    }

    expression = displayResult.toString() + op;
    currentInput = "";
    updateDisplay();
  }

  // Percent Button (Click + Keyboard)
  $("#percent").on("click", function () {
    handlePercent();
  });

  $(document).on("keydown", function (e) {
    if (e.key === "%") {
      handlePercent();
    }
  });


  function handlePercent() {
  // Case 1 Agar sirf result hai aur expression khali hai
  if (expression === "" && currentInput === "" && displayResult !== "") {
    let value = parseFloat(displayResult);
    let result = value / 100;
    displayResult = formatNumber(result);
    currentInput = displayResult;
    $("#display").val(displayResult);
    $("#roundDisplay").text(displayResult);
    return;
  }

  // Case 2 Normal percent (operator ke sath)
  if (expression === "" || currentInput === "") return;

  let a = parseFloat(expression.match(/[\d.]+(?=[+\-*/]$)/)); // first number
  let b = parseFloat(currentInput); // second number
  let op = expression.slice(-1);    // last operator
  let result = 0;

  if (op === "+") {
    result = a + (a * b / 100);
    currentInput = (a * b / 100).toString();
  } else if (op === "-") {
    result = a - (a * b / 100);
    currentInput = (a * b / 100).toString();
  } else if (op === "*") {
    result = a * (b / 100);
    currentInput = (b / 100).toString();
  } else if (op === "/") {
    result = a / (b / 100);
    currentInput = (b / 100).toString();
  }

  displayResult = formatNumber(result);
  expression = a + op;
  $("#display").val(currentInput);
  $("#roundDisplay").text(expression + currentInput);
}





  // Decimal Button (Click + Keyboard)
  $(".decimal").on("click", function () {
    handleDecimal();
  });

  $(document).on("keydown", function (e) {
    if (e.key === ".") {
      handleDecimal();
    }
  });



  function handleDecimal() {
    if (currentInput.includes(".")) return;
    currentInput += ".";
    updateDisplay();
  }


  // Equals Button (Click + Keyboard)
  $("#equals").on("click", function () {
    handleEquals();
  });

  $(document).on("keydown", function (e) {
    if (e.key === "=" || e.key === "Enter") {
      handleEquals();
    }
  });


  //handle qual
function handleEquals() {
  if (currentInput !== "" || expression !== "") {
    if (currentInput !== "") {
      expression += currentInput;
    } else {
      // agar sirf number + operator hai (e.g. "2+")
      if (/^[\d.]+[+\-*/]$/.test(expression)) {
        let num = expression.match(/^[\d.]+/)[0]; // number nikal lo
        expression += num; // same number dobara laga do
      }
    }

    displayResult = evaluateExpression(expression);
    displayResult = formatNumber(displayResult); // round result
    $("#display").val(displayResult);
    $("#roundDisplay").text(expression + " =");
    lastExpression = expression;
    currentInput = "";
    expression = "";
  } else if (lastExpression !== "" && displayResult !== "") {
    let repeatPart = lastExpression.replace(/^[\d.]+/, "");
    let newExpr = displayResult + repeatPart;
    displayResult = evaluateExpression(newExpr);
    displayResult = formatNumber(displayResult);
    $("#display").val(displayResult);
    $("#roundDisplay").text(newExpr + " =");
  }
}


  // Clear Button (Click + Keyboard)
  $("#clear").on("click", function () {
    clearAll();
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape") {
      clearAll();
    }
  });

  function clearAll() {
    currentInput = "";
    expression = "";
    displayResult = "";
    enableButtons();
    updateDisplay();
  }

  // Backspace Keyboard and remove click
  $("#remove").on("click", function(){
    currentInput = currentInput.slice(0, -1);
      updateDisplay();
  })
  $(document).on("keydown", function (e) {
    if (e.key === "Backspace") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }
  });

  // Prevent button focus outline  
  $("button").on("mousedown", function (e) {
    e.preventDefault();
  });
});