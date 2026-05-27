document.getElementById("myform").addEventListener("submit", function (e) {
  e.preventDefault(); //form submit stop
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; //Set a criteria for the email .the patter can must follow rule.

  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("passwordError").innerHTML = "";

  let valid = true;
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Name is required";
    valid = false;
  }
  if (email === "") {
    document.getElementById("emailError").innerHTML = "E-mail is required";
    valid = false;
  } else if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerHTML = "Invalid email ";
    valid = false;
  }

  if (password === "") {
    document.getElementById("passwordError").innerHTML = "Password is required";
    valid = false;
  } else if (password.length < 6) {
    document.getElementById("passwordError").innerHTML =
      "Password must be at least 6 characters";
    valid = false;
  }

  if (valid) {
    alert("form submitted successfully");
  }
});
