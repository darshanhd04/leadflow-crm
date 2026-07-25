import { FaHistory, FaUser, FaClock } from "react-icons/fa";

const RecentActivities = ({ activities }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
            <FaHistory className="text-lg" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Recent Audit Log
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Real-time user & lead action updates
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
          {activities?.length || 0} Actions
        </span>
      </div>

      {!activities || activities.length === 0 ? (
        <div className="text-center py-10 text-slate-400">
          <FaClock className="mx-auto text-3xl mb-2 opacity-50" />
          <p className="text-sm font-medium">No recent activities logged yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="pb-3 px-3">Action performed</th>
                <th className="pb-3 px-3">User</th>
                <th className="pb-3 px-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {activities.map((activity) => (
                <tr key={activity._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-3 font-semibold text-slate-800">
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/60">
                      {activity.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-slate-600 font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold">
                        {activity.user?.fullName ? activity.user.fullName.charAt(0) : "U"}
                      </div>
                      <span>{activity.user?.fullName || "System Admin"}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-right text-xs font-medium text-slate-400 whitespace-nowrap">
                    {new Date(activity.createdAt).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentActivities;