//synchronous

// let a=prompt("What is your name")
// let b=prompt("What is your age")
// let c=prompt("What is your favourite dish")
// console.log(a +" is " + b + " year old has " + c + " favourite dish ")

//asynchronous

console.log("start");
setTimeout(function () {
  console.log("Hey i am good");
}, 3000);
console.log("End");
