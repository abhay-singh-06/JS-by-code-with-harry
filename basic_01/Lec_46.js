// alert("Hello");

// let a = setTimeout(function () {
//   alert("I am inside of settimeout");
// }, 5000);
// let b=prompt("Do you want to run setTimeout")
// if("n"==b){
//     clearTimeout(a)
// }
// console.log(a);

const sum = (a, b, c) => {
  console.log("Yes code is running" + (a + b + c));
  a + b + c;
};
setTimeout(sum, 1000, 1, 2, 3);
