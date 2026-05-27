// const loadScript = async (src) => {
//   return new Promise((resolve, reject) => {
//     let script = document.createElement("script");
//     script.src = src;
//     script.onload = () => {
//       resolve(src + "Done success");
//     };
//     document.head.append(script);
//   });
// };

// let a = loadScript(
//   "https://cdn.jsdelivr.net/npm//bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js",
// );
// a.then((value) => {
//   console.log(value);
// });

// Question - 3

// const main2 = async () => {
//   console.log(new Date().getMilliseconds());
//   let a = await loadScript(
//     "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
//   );
//   console.log(a);
//   console.log(new Date().getMilliseconds);
// };
// main2();


// Question -3

// let p = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject(new Error("Please this is not acceptable"));
//     }, 3000);
//   });
// };

// let a = async () => {
//   try {
//     let c = await p();
//     console.log(c);
//   } catch (err) {
//     console.log("This error has being handled");
//   }
//   console.log(new Date().getMilliseconds());
// };

// a();


// Question -4

let p1=async()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(10)
    },2000)
  })
}
let p2=async()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(15)
    },2000)
  })
}
let p3=async()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(20)
    },2000)
  })
}

const run =async(()=>{
  console.time(run)
  let a1=p1()
  let a2=p2()
  let a3=p3()

  let a1a2a3 =await Promise.all([a1,a2,a3])
  //console.log(a1a2a3)
  console.log(a1,a2,a3)
})