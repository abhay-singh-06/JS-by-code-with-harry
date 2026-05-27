let textarea = document.getElementById("textInput");
let counter = document.getElementById("charCounter");

textarea.addEventListener("input", function () {
  counter.textContent = textarea.value.length;
});
