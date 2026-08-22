import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Send, AlertCircle } from "lucide-react";

// Zod validation schema
const ticketSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  category: z.enum(["Hardware", "Network", "Software"]),
  priority: z.enum(["Low", "Medium", "High"]),
  description: z.string().min(15, "Description must be at least 15 characters long"),
});

export default function TicketForm({ onAddTicket }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      category: "Network",
      priority: "Medium",
    },
  });

  const onSubmit = (data) => {
    const newTicket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      ...data,
      status: "Pending",
      submittedBy: "Employee User",
      createdAt: new Date().toISOString().replace("T", " ").substring(0, 16),
    };

    onAddTicket(newTicket);
    toast.success("IT Ticket submitted successfully!");
    reset();
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto shadow-xl">
      <h3 className="text-xl font-bold text-white mb-2">Submit an IT Complaint</h3>
      <p className="text-slate-400 text-sm mb-6">Fill out the details below to open a ticket with the IT Helpdesk team.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-left">
        {/* Issue Title */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Issue Title</label>
          <input
            {...register("title")}
            placeholder="e.g., WiFi connection dropping in Conference Room B"
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
          />
          {errors.title && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.title.message}
            </p>
          )}
        </div>

        {/* Category & Priority Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Category</label>
            <select
              {...register("category")}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="Network">Network</option>
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Urgency Priority</label>
            <select
              {...register("priority")}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Detailed Description</label>
          <textarea
            {...register("description")}
            rows="4"
            placeholder="Provide relevant details, error messages, or steps leading to the issue..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
          ></textarea>
          {errors.description && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.description.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
        >
          <Send className="w-4 h-4" />
          Submit Ticket
        </button>
      </form>
    </div>
  );
}