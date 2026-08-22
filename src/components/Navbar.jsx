import React from "react";
import { Shield, User, LifeBuoy } from "lucide-react";

export default function Navbar({ role, setRole }) {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-lg text-white">
          <LifeBuoy className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">
            Corporate IT Portal
          </h1>
          <p className="text-xs text-slate-400">Helpdesk & Ticket System</p>
        </div>
      </div>

      {/* Role Toggle Switch */}
      <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
        <button
          onClick={() => setRole("Employee")}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            role === "Employee"
              ? "bg-indigo-600 text-white shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" />
          Employee
        </button>
        <button
          onClick={() => setRole("Admin")}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            role === "Admin"
              ? "bg-indigo-600 text-white shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
        >
          <Shield className="w-4 h-4" />
          IT Admin
        </button>
      </div>
    </nav>
  );
}