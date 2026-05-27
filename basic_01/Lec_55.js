let p1 = new Promise(function (resolve, reject) {
  console.log("Promises is Pending");
  setTimeout(() => {
    console.log("I am a Promise and i am resolve");
    resolve(true);
  }, 5000);
});
let p2 = newPromise(function (resolve, reject) {
  console.log("Promises is Pending");
  setTimeout(() => {
    console.log("I am a Promise and i am reject");
    reject(new Error("I am an error"));
  }, 5000);
});

console.log(p1);
console.log(p2);
