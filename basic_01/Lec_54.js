let promise = new Promise(function (resolve, reject) {
  alert("Hello");
  resolve(54);
});

console.log("Hello one");
setTimeout(function () {
  console.log("Hello after 2 sec");
}, 2000);
console.log("My name is" + "Devil");
console.log(promise);
