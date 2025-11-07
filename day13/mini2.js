
async function fetchEmployees() {
  const response = await fetch('mini2.json');
  const employees = await response.json();
  displayEmployees(employees);
}

// Display employee list
function displayEmployees(employees) {
  const list = document.getElementById('employeeList');
  list.innerHTML = '';

  employees.forEach(emp => {
    const div = document.createElement('div');
    div.innerHTML = `
      <strong>${emp.name}</strong> - ${emp.position}
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;
    list.appendChild(div);
  });
}

// Add new employee (frontend only simulation)
document.getElementById('addBtn').addEventListener('click', () => {
  const name = document.getElementById('name').value;
  const position = document.getElementById('position').value;

  if (name && position) {
    alert(`Employee Added: ${name} (${position})`);
    // Normally here we’d update the JSON file using a backend API.
  }
});

// Delete employee (frontend only simulation)
function deleteEmployee(id) {
  alert(`Employee with ID ${id} deleted!`);
  // In real app, this would update the JSON file on the server.
}

// Load employees on page start
fetchEmployees();
