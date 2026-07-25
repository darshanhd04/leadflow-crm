import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function StatusChart({ data = [] }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Leads by Status Stage
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Volume of leads across each sales pipeline stage
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="_id" stroke="#94A3B8" fontSize={12} tickLine={false} />
            <YAxis allowDecimals={false} stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0F172A",
                borderRadius: "12px",
                border: "none",
                color: "#FFF",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3)",
              }}
            />
            <Bar
              dataKey="count"
              radius={[8, 8, 0, 0]}
              fill="#3B82F6"
              name="Leads"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default StatusChart;