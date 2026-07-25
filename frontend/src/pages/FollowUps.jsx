import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaCalendarCheck, FaClock, FaCheckCircle, FaExclamationTriangle, FaPlus } from "react-icons/fa";

import Layout from "../components/layout/Layout";
import FollowUpTable from "../components/followups/FollowUpTable";
import AddFollowUpModal from "../components/followups/AddFollowUpModal";

import {
  getTodayFollowUps,
  getUpcomingFollowUps,
  getOverdueFollowUps,
} from "../services/followUpService";

function FollowUps() {
  const [todayLeads, setTodayLeads] = useState([]);
  const [upcomingLeads, setUpcomingLeads] = useState([]);
  const [overdueLeads, setOverdueLeads] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFollowUps();
  }, []);

  const fetchFollowUps = async () => {
    try {
      setLoading(true);

      const [today, upcoming, overdue] = await Promise.all([
        getTodayFollowUps(),
        getUpcomingFollowUps(),
        getOverdueFollowUps(),
      ]);

      setTodayLeads(today.leads || []);
      setUpcomingLeads(upcoming.leads || []);
      setOverdueLeads(overdue.leads || []);
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Failed to load follow-ups."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
            <FaCalendarCheck />
            <span>Follow-up Management</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Follow-up Tasks & Schedule
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Keep track of today's priority calls, upcoming pipeline demos, and overdue reminders.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 active:scale-95 text-white font-semibold text-xs shadow-glow transition-all"
        >
          <FaPlus />
          <span>Schedule Follow-up</span>
        </button>
      </div>

      {/* Add Follow-up Modal */}
      <AddFollowUpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchFollowUps}
      />


      {/* Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Today's Tasks
            </span>
            <h2 className="text-3xl font-extrabold text-brand-600 mt-1">
              {todayLeads.length}
            </h2>
          </div>
          <div className="p-3.5 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
            <FaClock className="text-xl" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Upcoming Scheduled
            </span>
            <h2 className="text-3xl font-extrabold text-emerald-600 mt-1">
              {upcomingLeads.length}
            </h2>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <FaCheckCircle className="text-xl" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Overdue Pending
            </span>
            <h2 className="text-3xl font-extrabold text-rose-600 mt-1">
              {overdueLeads.length}
            </h2>
          </div>
          <div className="p-3.5 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100">
            <FaExclamationTriangle className="text-xl" />
          </div>
        </div>
      </div>

      {/* Task Tables */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-16 text-center">
          <div className="w-10 h-10 rounded-full border-4 border-brand-500/20 border-t-brand-600 animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-500">Loading Follow-up Schedules...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <FollowUpTable title="Today's Priority Follow-ups" leads={todayLeads} onRefresh={fetchFollowUps} />
          <FollowUpTable title="Upcoming Pipeline Tasks" leads={upcomingLeads} onRefresh={fetchFollowUps} />
          <FollowUpTable title="Overdue Follow-up Reminders" leads={overdueLeads} onRefresh={fetchFollowUps} />
        </div>

      )}
    </Layout>
  );
}

export default FollowUps;