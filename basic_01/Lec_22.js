//Exercise =Guess The Number
let a = Math.random * 100 + 1;
a = Number.parseInt(a);
let inp;
let score = 100;
while (inp != a) {
  score = score - 1;
  inp = prompt("Enter the Number: ");
  if (inp == a) {
    console.log("Congrate you guess correct number");
    console.log(`You guess the actual Number in ${100 - score}chances.`);
  } else if (inp > a && inp < 100) {
    console.log("You guess number is too high");
  } else if (inp < a && inp > 0) {
    console.log("You guess number is too low");
  } else {
    console.log("Enter the number between 1 to 100");
  }
}
