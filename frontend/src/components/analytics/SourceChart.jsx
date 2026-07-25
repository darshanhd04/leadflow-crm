import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#3B82F6", // Website - Blue
  "#10B981", // Referral - Emerald
  "#8B5CF6", // LinkedIn - Purple
  "#F59E0B", // Email - Amber
  "#06B6D4", // Facebook - Cyan
  "#EC4899", // Instagram - Pink
  "#64748B", // Other - Slate
];

function SourceChart({ data = [] }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Leads by Acquisition Source
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Channel breakdown of where incoming leads originate
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="_id"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={3}
              cornerRadius={6}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#0F172A",
                borderRadius: "12px",
                border: "none",
                color: "#FFF",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)",
              }}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SourceChart;