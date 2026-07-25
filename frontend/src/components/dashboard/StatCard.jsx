import { FaUsers, FaUserPlus, FaPhoneAlt, FaCheckCircle, FaTimesCircle, FaPaperPlane } from "react-icons/fa";

const iconMap = {
  "Total Leads": { icon: FaUsers, bg: "bg-blue-500/10 text-blue-600 border-blue-200" },
  "New Leads": { icon: FaUserPlus, bg: "bg-emerald-500/10 text-emerald-600 border-emerald-200" },
  "Contacted": { icon: FaPhoneAlt, bg: "bg-amber-500/10 text-amber-600 border-amber-200" },
  "Qualified": { icon: FaCheckCircle, bg: "bg-purple-500/10 text-purple-600 border-purple-200" },
  "Proposal Sent": { icon: FaPaperPlane, bg: "bg-indigo-500/10 text-indigo-600 border-indigo-200" },
  "Lost": { icon: FaTimesCircle, bg: "bg-rose-500/10 text-rose-600 border-rose-200" },
};

const StatCard = ({ title, value, color }) => {
  const meta = iconMap[title] || { icon: FaUsers, bg: "bg-slate-100 text-slate-700 border-slate-200" };
  const Icon = meta.icon;

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 group relative overflow-hidden">
      {/* Accent gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {title}
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
            {value.toLocaleString()}
          </h2>
        </div>

        <div className={`p-3 rounded-xl border ${meta.bg} transition-transform group-hover:scale-110 duration-200`}>
          <Icon className="text-xl" />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
          Live
        </span>
        <span>Updated real-time</span>
      </div>
    </div>
  );
};

export default StatCard;