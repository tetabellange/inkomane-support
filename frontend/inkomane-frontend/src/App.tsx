import { useState, useEffect } from "react";
import api from "./services/api";
import type { Ticket } from "./types/Ticket";

// Sidebar component
const Sidebar = ({ onLogout }: { onLogout: () => void }) => (
  <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
    <div className="text-2xl font-bold p-6 border-b border-gray-700">
      INKOMANE
    </div>
    <nav className="flex-1 p-4 space-y-2">
      <button className="w-full text-left p-2 rounded hover:bg-gray-700 transition">
        Dashboard
      </button>
      <button className="w-full text-left p-2 rounded hover:bg-gray-700 transition">
        Tickets
      </button>
      <button
        onClick={onLogout}
        className="w-full text-left p-2 rounded hover:bg-red-700 transition mt-auto bg-red-600"
      >
        Logout
      </button>
    </nav>
  </div>
);

// Header
const Header = ({ title }: { title: string }) => (
  <div className="bg-white shadow px-6 py-4 sticky top-0 z-10">
    <h1 className="text-2xl font-bold">{title}</h1>
  </div>
);

// Dashboard Cards
const DashboardCards = ({ tickets }: { tickets: Ticket[] }) => {
  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "New" || t.status === "In Progress").length;
  const highPriority = tickets.filter((t) => t.priority === "High" || t.priority === "Urgent").length;

  const cardStyle = "bg-white p-4 rounded shadow flex-1 flex flex-col justify-center";

  return (
    <div className="flex gap-4 mb-6 flex-wrap">
      <div className={cardStyle}>
        <div className="text-gray-500">Total Tickets</div>
        <div className="text-2xl font-bold">{total}</div>
      </div>
      <div className={cardStyle}>
        <div className="text-gray-500">Open Tickets</div>
        <div className="text-2xl font-bold">{open}</div>
      </div>
      <div className={cardStyle}>
        <div className="text-gray-500">High Priority</div>
        <div className="text-2xl font-bold text-red-600">{highPriority}</div>
      </div>
    </div>
  );
};

// Tickets Page
const TicketsPage = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState<Ticket["priority"]>("Normal");
  const [customer, setCustomer] = useState("");

  const fetchTickets = async () => {
    try {
      const response = await api.get("/tickets");
      setTickets(response.data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  const createTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post("/tickets", { subject, priority, customer, status: "New" });
      setTickets([...tickets, response.data]);
      setSubject("");
      setCustomer("");
      setPriority("Normal");
    } catch (error) {
      console.error("Error creating ticket:", error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div className="flex flex-col flex-1 p-6 bg-gray-100">
      <Header title="Dashboard" />

      <DashboardCards tickets={tickets} />

      {/* Add Ticket Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <form onSubmit={createTicket} className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border p-2 rounded flex-1"
            required
          />
          <input
            type="text"
            placeholder="Customer"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            className="border p-2 rounded flex-1"
            required
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Ticket["priority"])}
            className="border p-2 rounded"
          >
            <option>Low</option>
            <option>Normal</option>
            <option>High</option>
            <option>Urgent</option>
          </select>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add Ticket
          </button>
        </form>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Subject</th>
              <th className="border p-2">Customer</th>
              <th className="border p-2">Priority</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Internal Note</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="border p-2">{t.id}</td>
                <td className="border p-2">{t.subject}</td>
                <td className="border p-2">{t.customer}</td>
                <td className="border p-2">
                  <span
                    className={`px-2 py-1 rounded font-semibold ${
                      t.priority === "Low"
                        ? "bg-green-200 text-green-800"
                        : t.priority === "Normal"
                        ? "bg-blue-200 text-blue-800"
                        : t.priority === "High"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="border p-2">
                  <select
                    value={t.status}
                    onChange={(e) => {
                      const newStatus = e.target.value as Ticket["status"];
                      const updatedTickets = tickets.map(ticket =>
                        ticket.id === t.id ? { ...ticket, status: newStatus } : ticket
                      );
                      setTickets(updatedTickets);
                    }}
                    className="border p-1 rounded w-full"
                  >
                    <option>New</option>
                    <option>In Progress</option>
                    <option>On Hold</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </td>
                <td className="border p-2">
                  <input
                    type="text"
                    placeholder="Add note"
                    value={t.note || ""}
                    onChange={(e) => {
                      const updatedTickets = tickets.map(ticket =>
                        ticket.id === t.id ? { ...ticket, note: e.target.value } : ticket
                      );
                      setTickets(updatedTickets);
                    }}
                    className="border p-1 rounded w-full"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Login Page
const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/login", { email, password });
      onLogin();
    } catch (error) {
      console.error(error);
      setMessage("Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form className="bg-white p-6 rounded shadow-md w-96" onSubmit={handleLogin}>
        <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
        <label className="block mb-4">
          Email
          <input
            type="email"
            className="w-full border p-2 rounded mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="block mb-4">
          Password
          <input
            type="password"
            className="w-full border p-2 rounded mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>
        {message && <p className="mt-4 text-center text-red-500">{message}</p>}
      </form>
    </div>
  );
};

// Main App
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="flex h-screen">
      <Sidebar onLogout={() => setLoggedIn(false)} />
      <div className="flex-1 overflow-auto">
        <TicketsPage />
      </div>
    </div>
  );
}
