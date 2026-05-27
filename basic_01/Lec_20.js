let arr = [20, 30, 45];
let a = arr.map((value, index, array) => {
  console.log(value, index, array);
  return value + 1;
});
console.log(a);

//Array Filter method
let arr2 = [45, 49, 10, 2, 3, 5];
let a2 = arr2.filter((a) => {
  return a < 10;
});
console.log(a2);
