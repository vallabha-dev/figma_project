// Simple mock data for subscribers
const subscribers = [
  { name: "John Doe", email: "john@example.com", date: "2025-01-15", status: "Active" },
  { name: "Jane Smith", email: "jane@example.com", date: "2025-02-20", status: "Active" },
  { name: "Michael Johnson", email: "michael@example.com", date: "2025-03-10", status: "Pending" },
  { name: "Emily Davis", email: "emily@example.com", date: "2024-12-05", status: "Active" },
  { name: "Robert Brown", email: "robert@example.com", date: "2025-01-28", status: "Inactive" },
];

// Login simulation
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("login-page").classList.remove("active");
  document.getElementById("dashboard-page").classList.add("active");
  loadSubscribers();
});

// Logout
document.getElementById("logout-btn").addEventListener("click", () => {
  document.getElementById("dashboard-page").classList.remove("active");
  document.getElementById("login-page").classList.add("active");
});

// Load subscriber list
function loadSubscribers() {
  const tbody = document.getElementById("subscriber-table");
  tbody.innerHTML = "";
  subscribers.forEach((s) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${new Date(s.date).toLocaleDateString()}</td>
      <td><span class="badge ${s.status.toLowerCase()}">${s.status}</span></td>
    `;
    tbody.appendChild(row);
  });
}
