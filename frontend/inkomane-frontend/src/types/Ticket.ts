export type Ticket = {
  id: number;
  subject: string;
  customer: string;
  priority: "Low" | "Normal" | "High" | "Urgent";
  status: "New" | "In Progress" | "On Hold" | "Resolved" | "Closed";
  note?: string; // optional internal note
};
