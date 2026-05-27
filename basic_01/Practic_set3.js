let marks = {
  harry: 20,
  subham: 30,
  vikash: 40,
  dristi: 60,
};

// Problem No 2

// for (let i = 0; i < Object.Keys(marks).length; i++)
//   console.log(
//     "The marks of" +
//       Object.Keys(marks)[i] +
//       "are" +
//       marks[Object.Keys(marks)[i]],
//   );

// Problem No 2
for (let key in marks) {
  // console.log("The Marks of " + key + " are f" + marks[key]);
}

// Problem No:3,4

// let cn =43
// let i
// while(i!=4){
//  console.log("Try again");
// i=prompt("Enter the Number")
// }
// console.log("You have Enter the correct no")

// Problem No:5

let mean = (a, b, c, d) => {
  return (a + b + c + d) / 4;
};
console.log(mean(4, 5, 6, 7));
