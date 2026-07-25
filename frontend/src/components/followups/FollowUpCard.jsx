import { useState } from "react";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaCheckCircle, FaSave, FaClock } from "react-icons/fa";
import {
  updateFollowUp,
  completeFollowUp,
} from "../../services/followUpService";

const FollowUpCard = ({ lead, onUpdate }) => {
  const [followUpDate, setFollowUpDate] = useState(
    lead.followUpDate
      ? new Date(lead.followUpDate).toISOString().slice(0, 16)
      : ""
  );

  const [followUpNote, setFollowUpNote] = useState(
    lead.followUpNote || ""
  );

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!followUpDate) {
      return toast.error("Please select a follow-up date.");
    }

    try {
      setLoading(true);

      await updateFollowUp(lead._id, {
        followUpDate,
        followUpNote,
      });

      toast.success("Follow-up updated successfully.");

      if (onUpdate) onUpdate();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update follow-up."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async () => {
    try {
      setLoading(true);

      await completeFollowUp(lead._id);

      toast.success("Follow-up marked as completed.");

      if (onUpdate) onUpdate();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to complete follow-up."
      );
    } finally {
      setLoading(false);
    }
  };

  const statusBadge = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Missed: "bg-rose-50 text-rose-700 border-rose-200",
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 md:p-8 mt-8">
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <FaCalendarAlt className="text-xl" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Follow-up Scheduling & Tasks
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Schedule next touchpoint and keep meeting notes
            </p>
          </div>
        </div>

        <span
          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${
            statusBadge[lead.followUpStatus] || "bg-slate-100 text-slate-700 border-slate-200"
          }`}
        >
          {lead.followUpStatus || "Pending"}
        </span>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Scheduled Date & Time
            </label>
            <input
              type="datetime-local"
              className="w-full pl-4 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-medium text-slate-700"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Current Status
            </label>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700 flex items-center gap-2">
              <FaClock className="text-brand-500" />
              <span>{lead.followUpStatus || "Pending"}</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Task Instructions & Agenda Notes
          </label>
          <textarea
            rows="3"
            className="w-full p-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
            placeholder="e.g. Call client to discuss enterprise proposal pricing..."
            value={followUpNote}
            onChange={(e) => setFollowUpNote(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={loading}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 active:scale-95 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-glow transition-all disabled:opacity-50"
          >
            <FaSave />
            <span>Save Schedule</span>
          </button>

          {lead.followUpStatus !== "Completed" && (
            <button
              onClick={handleComplete}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all disabled:opacity-50"
            >
              <FaCheckCircle />
              <span>Mark as Completed</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowUpCard;