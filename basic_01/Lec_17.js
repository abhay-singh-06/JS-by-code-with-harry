let marks = [10, 20, 30, 40];
//console.log(typeof marks);

let a = marks.toString(); //a is now a string
console.log(a, typeof a);
let c = marks.join("  and   ");
console.log(c, typeof c);

let r = marks.pop(); //remove the last element
console.log(marks, r);

marks.push(45);
console.log(marks);
marks.shift();
console.log(marks); //remove the first element

marks.unshift(10); //Add element at the first position
console.log(marks);
