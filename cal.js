let input_25DEV054 = "";

function clickval(value) {
  input_25DEV054  += value;
  document.getElementById("screen").value = input_25DEV054 ;
}

function output() {
  let str_25DEV054  = document.getElementById("screen").value;
  let numbers_25DEV054  = [];
  let operators_25DEV054  = [];
  let currNum_25DEV054  = "";

  for (let i = 0; i < str_25DEV054.length; i++) {
    let currChar_25DEV054  = str_25DEV054[i];

    if ((currChar_25DEV054  >= 0 && currChar_25DEV054  <= 9) || currChar_25DEV054  == ".") {
      currNum_25DEV054  += currChar_25DEV054 ;
    } else {
      operators_25DEV054 .push(currChar_25DEV054 );
      numbers_25DEV054 .push(parseFloat(currNum_25DEV054 ));
      currNum_25DEV054  = "";
    }
  }
  numbers_25DEV054 .push(parseFloat(currNum_25DEV054 ));

  let firstNum_25DEV054 = numbers_25DEV054[0];
  for (let i = 0; i < operators_25DEV054.length; i++) {
    let currOp_25DEV054  = operators_25DEV054 [i];
    let secondNum_25DEV054  = numbers_25DEV054 [i + 1];

    if (currOp_25DEV054  == "+") {
      firstNum_25DEV054  += secondNum_25DEV054 ;
    } else if (currOp_25DEV054  == "-") {
      firstNum_25DEV054  -= secondNum_25DEV054 ;
    } else if (currOp_25DEV054  == "/") {
      firstNum_25DEV054  /= secondNum_25DEV054 ;
    } else if (currOp_25DEV054  == "*") {
      firstNum_25DEV054  *= secondNum_25DEV054 ;
    } else if (currOp_25DEV054  == x2) {
      function clicksqr() {
        input_25DEV054  = input_25DEV054  * input_25DEV054 ;
        document.getElementById("screen").value = input_25DEV054 ;
      }
    }
  }
  document.getElementById("screen").value = firstNum_25DEV054 ;
}

function clr() {
  input_25DEV054  = "";
  document.getElementById("screen").value = input_25DEV054 ;
}

function clkdeleate() {
  input_25DEV054  = input_25DEV054 .slice(0, input_25DEV054 .length - 1);
  document.getElementById("screen").value = input_25DEV054;
}
