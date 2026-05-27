function filterOption() {
  let input = document.getElementById("searchBox").value.toLowerCase();
  let options = document.getElementsByClassName("option");
  for (let i = 0; i < options.length; i++) {
    let text = options[i].innerText.toLowerCase();
    if (text.includes(input)) {
      options[i].style.display = "";
    } else {
      options[i].style.display = "none";
    }
  }
}
