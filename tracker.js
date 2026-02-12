const form = document.getElementById('expenseForm');
const table = document.getElementById('expenseTable').querySelector('tbody');
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function updateTable() {
  table.innerHTML = '';
  expenses.forEach((exp, index) => {
    const row = `<tr>
      <td>${exp.desc}</td>
      <td>₹${exp.amount}</td>
      <td>${exp.date}</td>
      <td>${exp.category}</td>
      <td><button onclick="editExpense(${index})">Edit</button><button onclick="deleteExpense(${index})">Delete</button></td>
    </tr>`;
    table.innerHTML += row;
  });
  localStorage.setItem('expenses', JSON.stringify(expenses));
  updateChart();
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const newExp = {
    desc: document.getElementById('desc').value,
    amount: parseFloat(document.getElementById('amount').value),
    date: document.getElementById('date').value,
    category: document.getElementById('category').value,
  };
  expenses.push(newExp);
  updateTable();
  form.reset();
});

function deleteExpense(index) {
  expenses.splice(index, 1);
  updateTable();
}

// Edit Expense
function editExpense(index) {
  const exp = expenses[index];
  document.getElementById('desc').value = exp.desc;
  document.getElementById('amount').value = exp.amount;
  document.getElementById('date').value = exp.date;
  document.getElementById('category').value = exp.category;
  expenses.splice(index, 1);
  updateTable();
}

function updateChart() {
  const categories = ['Food', 'Travel', 'Bills', 'Shopping'];
  const data = categories.map(category => {
    return expenses.filter(exp => exp.category === category).reduce((total, exp) => total + exp.amount, 0);
  });

  const ctx = document.getElementById('expenseChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: categories,
      datasets: [{
        label: 'Expenses by Category',
        data: data,
        backgroundColor: ['#ff5733', '#33ff57', '#3357ff', '#ff33d7'],
        borderColor: '#000',
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true
