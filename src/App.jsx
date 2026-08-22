import React, { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import Navbar from "./components/Navbar";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import KanbanBoard from "./components/KanbanBoard";
import { initialTickets } from "./data/initialTickets";

export default function App() {
  const [role, setRole] = useState("Employee");

  // 1. LocalStorage Persistence Initialization
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("helpdesk_tickets");
    return saved ? JSON.parse(saved) : initialTickets;
  });

  // Sync to LocalStorage whenever tickets array updates
  useEffect(() => {
    localStorage.setItem("helpdesk_tickets", JSON.stringify(tickets));
  }, [tickets]);

  const handleAddTicket = (newTicket) => {
    setTickets((prevTickets) => [newTicket, ...prevTickets]);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket
      )
    );
    toast.success(`Ticket ${id} moved to ${newStatus}`);
  };

  // 2. Delete Ticket Handler
  const handleDeleteTicket = (id) => {
    setTickets((prevTickets) => prevTickets.filter((t) => t.id !== id));
    toast.error(`Ticket ${id} permanently deleted`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Toaster position="top-right" />
      <Navbar role={role} setRole={setRole} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6 p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold">Active Mode</span>
            <h2 className="text-lg font-semibold text-white">
              {role === "Employee" ? "Employee Portal (Submit Complaints)" : "IT Admin Board (Manage Tickets)"}
            </h2>
          </div>
          <span className="text-xs px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-slate-300">
            Total Tickets: {tickets.length}
          </span>
        </div>

        {role === "Employee" ? (
          <div>
            <TicketForm onAddTicket={handleAddTicket} />
            <TicketList tickets={tickets} />
          </div>
        ) : (
          <KanbanBoard
            tickets={tickets}
            onUpdateStatus={handleUpdateStatus}
            onDeleteTicket={handleDeleteTicket}
          />
        )}
      </main>
    </div>
  );
}