alert("hi");
let a = prompt("Enter here", "354");
a = Number.parseInt(a);
alert("you enter a of type" + typeof a);
let write = "Do you want to write in code";
if (write) {
  document.write(a);
} else {
  document.write("Please allowed to write");
}
