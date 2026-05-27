let array = [1, 2, 3, 45, 6, 7, 8, 9];
for (i = 0; i < array.length; i++)
  //console.log(array[i]);

  //ForEach
  array.forEach((element) => {
    // console.log(element * element);
  });

//Array From
let name = "Jitesh";
let arr = Array.from(name);
//console.log(arr);
//for ...of
for (let item of array) {
  // console.log(item);
}

//for...in
for (let item in array) {
  console.log(item);
}
