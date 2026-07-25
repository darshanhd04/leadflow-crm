import {
  FaUsers,
  FaUserCheck,
  FaUserClock,
  FaUserTimes,
} from "react-icons/fa";

function SummaryCards({ summary }) {
  const cards = [
    {
      title: "Total Leads",
      value: summary?.totalLeads || 0,
      gradient: "from-blue-500 to-indigo-600",
      icon: <FaUsers size={22} />,
      bg: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Qualified Prospects",
      value: summary?.qualified || 0,
      gradient: "from-emerald-500 to-teal-600",
      icon: <FaUserCheck size={22} />,
      bg: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "New Incoming Leads",
      value: summary?.newLeads || 0,
      gradient: "from-amber-500 to-orange-600",
      icon: <FaUserClock size={22} />,
      bg: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      title: "Lost Deals",
      value: summary?.lostLeads || 0,
      gradient: "from-rose-500 to-pink-600",
      icon: <FaUserTimes size={22} />,
      bg: "bg-rose-50 text-rose-600 border-rose-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 flex justify-between items-center hover:shadow-card-hover transition-all duration-300 group"
        >
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {card.title}
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              {card.value.toLocaleString()}
            </h2>
          </div>

          <div
            className={`p-3.5 rounded-2xl border ${card.bg} transition-transform group-hover:scale-110 duration-200`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;