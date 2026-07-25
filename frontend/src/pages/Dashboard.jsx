import { useEffect, useState } from "react";
import Layout from "../components/layout/Layout";
import StatCard from "../components/dashboard/StatCard";
import RecentActivities from "../components/dashboard/RecentActivities";
import LeadAnalytics from "../components/dashboard/LeadAnalytics";

import SummaryCards from "../components/analytics/SummaryCards";
import StatusChart from "../components/analytics/StatusChart";
import SourceChart from "../components/analytics/SourceChart";
import MonthlyChart from "../components/analytics/MonthlyChart";

import api from "../services/api";

import {
  getSummary,
  getStatusAnalytics,
  getSourceAnalytics,
  getMonthlyAnalytics,
} from "../services/analyticsService";
import { FaChartLine, FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contacted: 0,
    qualified: 0,
    proposalSent: 0,
    won: 0,
    lost: 0,
  });

  const [summary, setSummary] = useState({
    totalLeads: 0,
    newLeads: 0,
    qualified: 0,
    lostLeads: 0,
  });

  const [statusData, setStatusData] = useState([]);
  const [sourceData, setSourceData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    fetchAnalytics();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [statsRes, activityRes] = await Promise.all([
        api.get("/dashboard/stats", config),
        api.get("/dashboard/recent-activities", config),
      ]);

      if (statsRes.data.success) {
        setStats({
          totalLeads: statsRes.data.stats?.totalLeads ?? 0,
          newLeads: statsRes.data.stats?.newLeads ?? 0,
          contacted: statsRes.data.stats?.contacted ?? 0,
          qualified: statsRes.data.stats?.qualified ?? 0,
          proposalSent: statsRes.data.stats?.proposalSent ?? 0,
          won: statsRes.data.stats?.won ?? 0,
          lost: statsRes.data.stats?.lost ?? 0,
        });
      }

      if (activityRes.data.success) {
        setActivities(activityRes.data.activities || []);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const [summaryRes, statusRes, sourceRes, monthlyRes] =
        await Promise.all([
          getSummary(),
          getStatusAnalytics(),
          getSourceAnalytics(),
          getMonthlyAnalytics(),
        ]);

      if (summaryRes.success) {
        setSummary(summaryRes);
      }

      if (statusRes.success) {
        setStatusData(statusRes.data);
      }

      if (sourceRes.success) {
        setSourceData(sourceRes.data);
      }

      if (monthlyRes.success) {
        setMonthlyData(monthlyRes.data);
      }
    } catch (error) {
      console.error("Analytics Error:", error);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col justify-center items-center py-24 space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-brand-500/20 border-t-brand-600 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Pipeline Intelligence...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 md:p-10 shadow-2xl border border-slate-800">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-400/30">
              <FaChartLine />
              <span>Pipeline Intelligence Hub</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Welcome back to LeadFlow 👋
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your sales pipeline is active. Here is a high-level summary of lead acquisition, pipeline distribution, and recent deal conversions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/leads"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-glow transition-all active:scale-95"
            >
              <span>Manage Leads</span>
              <FaArrowRight className="text-xs" />
            </Link>
            <div className="px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-2">
              <FaCalendarAlt className="text-brand-400" />
              <span>{new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Pipeline Snapshot
          </h2>
          <span className="text-xs font-semibold text-slate-500">Real-time counts</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <StatCard title="Total Leads" value={stats.totalLeads} color="text-blue-600" />
          <StatCard title="New Leads" value={stats.newLeads} color="text-green-600" />
          <StatCard title="Contacted" value={stats.contacted} color="text-yellow-500" />
          <StatCard title="Qualified" value={stats.qualified} color="text-purple-600" />
          <StatCard title="Lost" value={stats.lost} color="text-red-600" />
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Visual Analytics Charts */}
      <div id="analytics" className="space-y-6 pt-4">
        <div className="border-b border-slate-200/80 pb-4">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Conversion Analytics & Channel Metrics
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Interactive distribution breakdowns across lead channels and statuses
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <StatusChart data={statusData} />
          <SourceChart data={sourceData} />
        </div>

        <MonthlyChart data={monthlyData} />

        <LeadAnalytics stats={stats} />
      </div>

      {/* Recent Activities */}
      <RecentActivities activities={activities} />
    </Layout>
  );
}

export default Dashboard;