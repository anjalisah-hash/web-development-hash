const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function updateList() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach((expense, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${expense.name} - ₹${expense.amount} (${expense.date}) 
      <button onclick="deleteExpense(${index})">❌</button>`;
    expenseList.appendChild(li);
    total += expense.amount;
  });

  totalDisplay.textContent = total;
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const date = document.getElementById("date").value;

  expenses.push({ name, amount, date });
  updateList();

  form.reset();
});

function deleteExpense(index) {
  expenses.splice(index, 1);
  updateList();
}

updateList();