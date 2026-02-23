let tickets = [
  {
    id: 1,
    subject: "Login issue",
    status: "OPEN",
    priority: "HIGH",
    customer: "John Doe",
    createdAt: "2026-01-06"
  }
];

// Export both tickets and a helper to add tickets
const addTicket = (ticket) => {
  tickets.push(ticket);
};

module.exports = {
  tickets,
  addTicket
};
