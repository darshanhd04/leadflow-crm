const StatusBadge = ({ status }) => {
  const styles = {
    New: "bg-blue-50 text-blue-700 border-blue-200/80 dot-bg-blue-500",
    Contacted: "bg-amber-50 text-amber-700 border-amber-200/80 dot-bg-amber-500",
    Qualified: "bg-purple-50 text-purple-700 border-purple-200/80 dot-bg-purple-500",
    "Proposal Sent": "bg-indigo-50 text-indigo-700 border-indigo-200/80 dot-bg-indigo-500",
    Won: "bg-emerald-50 text-emerald-700 border-emerald-200/80 dot-bg-emerald-500",
    Lost: "bg-rose-50 text-rose-700 border-rose-200/80 dot-bg-rose-500",
  };

  const dotColors = {
    New: "bg-blue-500",
    Contacted: "bg-amber-500",
    Qualified: "bg-purple-500",
    "Proposal Sent": "bg-indigo-500",
    Won: "bg-emerald-500",
    Lost: "bg-rose-500",
  };

  const currentStyle = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  const currentDot = dotColors[status] || "bg-slate-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${currentStyle}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${currentDot}`} />
      <span>{status || "Unknown"}</span>
    </span>
  );
};

export default StatusBadge;