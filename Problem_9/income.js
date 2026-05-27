let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (desc === "" || isNaN(amount)) {
    alert("Please Enter valid data");
    return;
  }

  const transaction = {
    id: Date.now(),
    desc,
    amount,
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";

  displayTransactions();
}

function displayTransactions() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let total = 0;

  transactions.forEach((t) => {
    total += t.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      ${t.desc} 
      <span class="${t.amount >= 0 ? "income" : "expense"}">
        ₹${t.amount}
      </span>
    `;

    list.appendChild(li);
  });

  document.getElementById("balance").innerText = total;
}

displayTransactions();
333333333;
