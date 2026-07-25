import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = [
  "#3B82F6", // New - Blue
  "#F59E0B", // Contacted - Amber
  "#A855F7", // Qualified - Purple
  "#6366F1", // Proposal - Indigo
  "#10B981", // Won - Emerald
  "#EF4444", // Lost - Rose
];

function LeadAnalytics({ stats }) {
  const pieData = [
    { name: "New", value: stats.newLeads },
    { name: "Contacted", value: stats.contacted },
    { name: "Qualified", value: stats.qualified },
    { name: "Proposal", value: stats.proposalSent },
    { name: "Won", value: stats.won },
    { name: "Lost", value: stats.lost },
  ];

  const barData = [
    {
      category: "Leads Breakdown",
      New: stats.newLeads,
      Contacted: stats.contacted,
      Qualified: stats.qualified,
      Proposal: stats.proposalSent,
      Won: stats.won,
      Lost: stats.lost,
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white text-xs p-3 rounded-xl shadow-xl border border-slate-800">
          <p className="font-semibold">{`${payload[0].name}: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Pie Chart */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Status Breakdown
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Visual breakdown of all leads by pipeline stage
          </p>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={4}
                cornerRadius={8}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Pipeline Volume Comparison
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Side-by-side metric totals for lead conversion stages
          </p>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="category" stroke="#94A3B8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="New" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Contacted" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Qualified" fill="#A855F7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Proposal" fill="#6366F1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Won" fill="#10B981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Lost" fill="#EF4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default LeadAnalytics;