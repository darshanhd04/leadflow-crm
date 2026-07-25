import { FaEye, FaEdit, FaTrash, FaBuilding, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function LeadTable({ leads, onDelete }) {
  // Generate consistent color for avatar based on lead name
  const getAvatarColor = (name = "") => {
    const bgColors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-indigo-500",
      "bg-emerald-500",
      "bg-amber-500",
      "bg-rose-500",
      "bg-cyan-500",
    ];
    let charCodeSum = 0;
    for (let i = 0; i < name.length; i++) {
      charCodeSum += name.charCodeAt(i);
    }
    return bgColors[charCodeSum % bgColors.length];
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Lead Contact</th>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Assigned Owner</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {leads.length > 0 ? (
              leads.map((lead) => {
                const avatarBg = getAvatarColor(lead.name);
                const initial = lead.name ? lead.name.charAt(0).toUpperCase() : "?";

                return (
                  <tr
                    key={lead._id}
                    className="hover:bg-slate-50/90 transition-colors group"
                  >
                    {/* Name + Email + Phone */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl ${avatarBg} text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0`}
                        >
                          {initial}
                        </div>
                        <div>
                          <Link
                            to={`/leads/${lead._id}`}
                            className="font-bold text-slate-900 hover:text-brand-600 transition-colors block"
                          >
                            {lead.name}
                          </Link>
                          <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                            <span className="flex items-center gap-1">
                              <FaEnvelope className="text-[10px] text-slate-400" />
                              {lead.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <FaPhone className="text-[10px] text-slate-400" />
                              {lead.phone}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-6 py-4 text-slate-700 font-medium">
                      {lead.company ? (
                        <div className="flex items-center gap-1.5">
                          <FaBuilding className="text-slate-400 text-xs" />
                          <span>{lead.company}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 font-normal">-</span>
                      )}
                    </td>

                    {/* Source */}
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200/60">
                        {lead.source || "Website"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <StatusBadge status={lead.status} />
                    </td>

                    {/* Assigned Owner */}
                    <td className="px-6 py-4 text-slate-600 font-medium">
                      {lead.assignedTo?.fullName ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 font-bold text-[10px] flex items-center justify-center">
                            {lead.assignedTo.fullName.charAt(0)}
                          </div>
                          <span>{lead.assignedTo.fullName}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Unassigned</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex justify-center items-center gap-2">
                        <Link
                          to={`/leads/${lead._id}`}
                          title="View Details"
                          className="p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
                        >
                          <FaEye className="text-base" />
                        </Link>

                        <Link
                          to={`/leads/edit/${lead._id}`}
                          title="Edit Lead"
                          className="p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all"
                        >
                          <FaEdit className="text-base" />
                        </Link>

                        <button
                          onClick={() => onDelete(lead._id)}
                          title="Delete Lead"
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                        >
                          <FaTrash className="text-base" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="py-12 text-center text-slate-400 font-medium text-sm"
                >
                  No matching leads found. Try refining your search query or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeadTable;