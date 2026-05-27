let a = prompt("What is your favorite number");

let x = btn.addEventListener("click", function (e) {
  alert("Hello world1!");
});
let y = btn.addEventListener("click", function (e) {
  alert("Hello world1!");
});

btn.addEventListener("click", x);
btn.addEventListener("click", y);

if ("a" == 2) {
  btn.removeEventListener("click", x);
}
