import React, { useState } from "react";
import { Search, Filter, CheckCircle, ArrowRight, Trash2, ShieldAlert } from "lucide-react";

export default function KanbanBoard({ tickets, onUpdateStatus, onDeleteTicket }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === "All" || ticket.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  // Helper for category badge styling
  const getCategoryStyle = (category) => {
    switch (category) {
      case "Hardware":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "Network":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
      case "Software":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-slate-700 text-slate-300";
    }
  };

  const columns = [
    { name: "Pending", color: "border-amber-500", badge: "bg-amber-500/10 text-amber-400" },
    { name: "In Progress", color: "border-blue-500", badge: "bg-blue-500/10 text-blue-400" },
    { name: "Resolved", color: "border-emerald-500", badge: "bg-emerald-500/10 text-emerald-400" },
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between bg-slate-900 p-4 border border-slate-800 rounded-xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search tickets by ID or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colTickets = filteredTickets.filter((t) => t.status === col.name);

          return (
            <div key={col.name} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full">
              <div className={`flex items-center justify-between pb-3 mb-4 border-b-2 ${col.color}`}>
                <h3 className="font-bold text-white flex items-center gap-2">{col.name}</h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${col.badge}`}>
                  {colTickets.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {colTickets.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg">
                    No tickets in {col.name}
                  </div>
                ) : (
                  colTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-slate-800/80 border border-slate-700 rounded-lg p-4 space-y-3 hover:border-slate-600 transition-all relative group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold text-indigo-400">{ticket.id}</span>
                        <div className="flex items-center gap-1.5">
                          {/* Category Badge */}
                          <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${getCategoryStyle(ticket.category)}`}>
                            {ticket.category}
                          </span>
                          {/* Priority Badge */}
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                              ticket.priority === "High"
                                ? "bg-red-500/20 text-red-400"
                                : ticket.priority === "Medium"
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-slate-700 text-slate-300"
                            }`}
                          >
                            {ticket.priority}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white leading-snug pr-6">{ticket.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{ticket.description}</p>
                      </div>

                      <div className="text-[11px] text-slate-400 flex justify-between items-center">
                        <span>By: {ticket.submittedBy}</span>
                        <span className="text-slate-500">{ticket.createdAt}</span>
                      </div>

                      {/* Management Action Buttons */}
                      <div className="pt-2 border-t border-slate-700/50 flex items-center gap-2">
                        {ticket.status === "Pending" && (
                          <button
                            onClick={() => onUpdateStatus(ticket.id, "In Progress")}
                            className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded font-medium transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            Start Work <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                        {ticket.status === "In Progress" && (
                          <button
                            onClick={() => onUpdateStatus(ticket.id, "Resolved")}
                            className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded font-medium transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            Mark Resolved <CheckCircle className="w-3 h-3" />
                          </button>
                        )}
                        {ticket.status === "Resolved" && (
                          <span className="flex-1 py-1 text-center text-[11px] text-emerald-400 font-medium flex items-center justify-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Completed
                          </span>
                        )}

                        {/* Delete Button */}
                        <button
                          onClick={() => onDeleteTicket(ticket.id)}
                          title="Delete Ticket"
                          className="p-1.5 bg-slate-700/50 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}