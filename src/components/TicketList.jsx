import React from "react";
import { Clock, Tag, AlertCircle } from "lucide-react";

export default function TicketList({ tickets }) {
  if (tickets.length === 0) return null;

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-left">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
        <span>Recent Submissions</span>
        <span className="text-xs font-normal text-slate-400">({tickets.length} total)</span>
      </h3>

      <div className="space-y-3">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="p-4 bg-slate-800/60 border border-slate-700/50 rounded-xl hover:border-slate-600 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono text-indigo-400 font-semibold">{ticket.id}</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  ticket.status === "Pending"
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    : ticket.status === "In Progress"
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                }`}
              >
                {ticket.status}
              </span>
            </div>

            <h4 className="text-sm font-semibold text-white mb-1">{ticket.title}</h4>
            <p className="text-xs text-slate-400 line-clamp-2 mb-3">{ticket.description}</p>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-700/40">
              <span className="flex items-center gap-1">
                <Tag className="w-3 h-3" /> {ticket.category} • {ticket.priority} Priority
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {ticket.createdAt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}