const express = require("express");
const cors = require("cors");

const app = express();

// ===== MIDDLEWARE =====
app.use(cors()); // allow requests from frontend
app.use(express.json()); // parse JSON bodies

// ===== DEMO DATA =====
let tickets = [
  { id: 1, subject: "Test ticket 1", priority: "High", customer: "Alice", status: "New" },
  { id: 2, subject: "Test ticket 2", priority: "Normal", customer: "Bob", status: "In Progress" },
];

// ===== ROUTES =====

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "INKOMANE API is running" });
});

// Tickets
app.get("/api/tickets", (req, res) => {
  res.json(tickets);
});

app.post("/api/tickets", (req, res) => {
  const { subject, priority, customer } = req.body;
  const newTicket = {
    id: tickets.length + 1,
    subject,
    priority,
    customer,
    status: "New",
  };
  tickets.push(newTicket);
  res.json(newTicket);
});

// ===== DEMO LOGIN =====
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  console.log(`Demo login attempt: ${email} / ${password}`);
  // Accept anything for demo
  res.json({ token: "demo-token" });
});

// ===== START SERVER =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
