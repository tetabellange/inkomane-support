const { tickets, addTicket } = require('../data/tickets');

// GET all tickets
exports.getAllTickets = (req, res) => {
  res.json(tickets);
};

// GET single ticket
exports.getTicketById = (req, res) => {
  const id = parseInt(req.params.id);
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  res.json(ticket);
};

// POST create ticket
exports.createTicket = (req, res) => {
  const { subject, priority, customer } = req.body;

  // Basic validation (demo-level)
  if (!subject || !priority || !customer) {
    return res.status(400).json({
      message: "subject, priority and customer are required"
    });
  }

  const newTicket = {
    id: tickets.length + 1,
    subject,
    priority,
    customer,
    status: "NEW",
    createdAt: new Date().toISOString()
  };

  addTicket(newTicket);

  res.status(201).json({
    message: "Ticket created successfully",
    ticket: newTicket
  });
};
