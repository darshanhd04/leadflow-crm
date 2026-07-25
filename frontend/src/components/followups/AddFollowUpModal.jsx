import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { FaCalendarPlus, FaTimes, FaUser, FaClock, FaNotesMedical } from "react-icons/fa";
import { getAllLeads } from "../../services/leadService";
import { updateFollowUp } from "../../services/followUpService";

const AddFollowUpModal = ({ isOpen, onClose, onSuccess }) => {
  const [leads, setLeads] = useState([]);
  const [selectedLeadId, setSelectedLeadId] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [followUpNote, setFollowUpNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingLeads, setFetchingLeads] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchLeadsList();
    }
  }, [isOpen]);

  const fetchLeadsList = async () => {
    try {
      setFetchingLeads(true);
      const res = await getAllLeads({ limit: 100 });
      const fetchedLeads = res.leads || res.data || res || [];
      setLeads(fetchedLeads);
      if (fetchedLeads.length > 0 && !selectedLeadId) {
        setSelectedLeadId(fetchedLeads[0]._id);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load leads for follow-up selection.");
    } finally {
      setFetchingLeads(false);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLeadId) {
      return toast.error("Please select a lead.");
    }
    if (!followUpDate) {
      return toast.error("Please select a scheduled date and time.");
    }

    try {
      setLoading(true);
      await updateFollowUp(selectedLeadId, {
        followUpDate,
        followUpNote,
      });

      toast.success("Follow-up scheduled successfully!");
      setFollowUpDate("");
      setFollowUpNote("");
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to schedule follow-up.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden space-y-6 p-6 sm:p-8 relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
              <FaCalendarPlus className="text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Schedule New Follow-up
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Assign a reminder & task agenda to a client lead
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Select Lead */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Client Lead *
            </label>
            <div className="relative">
              <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
              {fetchingLeads ? (
                <div className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-400 animate-pulse font-medium">
                  Loading available leads...
                </div>
              ) : (
                <select
                  value={selectedLeadId}
                  onChange={(e) => setSelectedLeadId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 font-semibold text-slate-800 transition-all cursor-pointer"
                  required
                >
                  <option value="" disabled>-- Choose a lead --</option>
                  {leads.map((lead) => (
                    <option key={lead._id} value={lead._id}>
                      {lead.name} {lead.company ? `(${lead.company})` : ""}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Date & Time */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Scheduled Date & Time *
            </label>
            <div className="relative">
              <FaClock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
              <input
                type="datetime-local"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 font-semibold text-slate-800 transition-all"
                required
              />
            </div>
          </div>

          {/* Note Snippet */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Task Agenda / Instructions
            </label>
            <textarea
              rows="3"
              placeholder="e.g. Discuss Q3 proposal pricing and setup demo call..."
              value={followUpNote}
              onChange={(e) => setFollowUpNote(e.target.value)}
              className="w-full p-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 font-medium text-slate-800 placeholder:text-slate-400 transition-all"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-semibold text-xs transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || fetchingLeads}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 active:scale-95 text-white font-semibold text-xs shadow-glow transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <FaCalendarPlus />
                  <span>Schedule Task</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFollowUpModal;
