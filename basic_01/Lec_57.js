let p1 = new Promise((resolve, reject) => {
  console.log("The promise is not resolve");
  setTimeout(() => {
    resolve(1);
  }, 2000);

  p1.then(() => {
    console.log("Hurry");
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(4);
      }, 3000);
    });
  }).then((value) => {
    console.log(value);
  });

  p1.then(() => {
    console.log("Promise is resolved");
  }, 2000);
});
