import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaCheckCircle, FaEye } from "react-icons/fa";
import { completeFollowUp } from "../../services/followUpService";

function FollowUpTable({ leads = [], title, onRefresh }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Missed":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const handleComplete = async (leadId) => {
    try {
      await completeFollowUp(leadId);
      toast.success("Follow-up marked as completed.");
      if (onRefresh) onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to complete follow-up.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden mb-8">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">{title}</h2>
        <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
          {leads.length} tasks
        </span>
      </div>

      {leads.length === 0 ? (
        <div className="p-8 text-center text-slate-400 text-sm font-medium">
          No tasks found under {title.toLowerCase()}.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-3.5">Lead Name</th>
                <th className="px-6 py-3.5">Company</th>
                <th className="px-6 py-3.5">Scheduled Date</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Note snippet</th>
                <th className="px-6 py-3.5 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {leads.map((lead) => (
                <tr
                  key={lead._id}
                  className="hover:bg-slate-50/90 transition-colors"
                >
                  <td className="px-6 py-4 font-bold text-slate-900">
                    <Link to={`/leads/${lead._id}`} className="hover:text-brand-600 transition-colors">
                      {lead.name}
                    </Link>
                  </td>

                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {lead.company || "-"}
                  </td>

                  <td className="px-6 py-4 text-xs font-semibold text-slate-700">
                    {lead.followUpDate
                      ? new Date(lead.followUpDate).toLocaleString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "-"}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                        lead.followUpStatus
                      )}`}
                    >
                      {lead.followUpStatus || "Pending"}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-xs text-slate-500 max-w-xs truncate">
                    {lead.followUpNote || "-"}
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {lead.followUpStatus !== "Completed" && (
                        <button
                          onClick={() => handleComplete(lead._id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold transition-colors"
                          title="Mark Completed"
                        >
                          <FaCheckCircle />
                          <span>Done</span>
                        </button>
                      )}
                      <Link
                        to={`/leads/${lead._id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-700 text-xs font-semibold transition-colors"
                      >
                        <FaEye />
                        <span>View</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default FollowUpTable;
