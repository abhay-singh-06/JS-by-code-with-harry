function add() {
  let a = Number(document.getElementById(num1).val);
  let b = Number(document.getElementById(num2).val);
  document.getElementById("result").innerText = a + b;
}

function sub() {
  let a = Number(document.getElementById(num1).value);
  let b = Number(document.getElementById(num2).value);
  document.getElementById("result").innerText = a - b;
}

function div() {
  let a = Number(document.getElementById(num1).value);
  let b = Number(document.getElementById(num2).value);
  document.getElementById("result").innerText = a * b;
}

function mudulo() {
  let a = Number(document.getElementById(num1).value);
  let b = Number(document.getElementById(num2).value);
  document.getElementById("result").innerText = a % b;
}
