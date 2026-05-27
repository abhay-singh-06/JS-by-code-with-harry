let mark = [10, 20, 30, 40, false, "Not Present"];
console.log(mark);
console.log(mark[0]);
console.log(mark[1]);
console.log(mark[2]);
console.log(mark[3]);
console.log(mark[4]);
//console.log(mark[5]);
console.log(mark[6]);
console.log(mark.length);
mark[6] = 53;
console.log(mark);
console.log(typeof mark);

//Quiz Question

for (let i = 0; i <= mark.length; i++) {
  console.log(mark[i]);
}
