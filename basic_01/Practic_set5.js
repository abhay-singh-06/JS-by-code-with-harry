// Question-1

// let arr = [10, 20, 30, 40];
// let a = prompt("Enter the number");
// arr.push(a);
// console.log(arr);

// Question-3

// let arr = [10, 20, 30, 40];
// let a;
// do{
//     let a = prompt("Enter the number");
//      arr.push(a);
// }while(a!=0)
//     console.log(arr);

// Question-4

// let arr = [20, 30, 34, 35, 38, 39];
// let n = arr.filter((x) => {
//   return x % 10 == 0;
// });
// console.log(n);

//Question-4

let arr = [20, 30, 34, 35, 38, 39];
let n = arr.map((x) => {
  return x * x;
});
console.log(n);
