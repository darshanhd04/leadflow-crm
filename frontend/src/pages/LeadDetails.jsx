import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaGlobe,
  FaCalendarAlt,
  FaArrowLeft,
  FaEdit,
  FaUserCheck,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import StatusBadge from "../components/leads/StatusBadge";
import NotesSection from "../components/leads/NotesSection";
import ActivityTimeline from "../components/leads/ActivityTimeline";
import FollowUpCard from "../components/followups/FollowUpCard";

import { getLeadById } from "../services/leadService";

function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLead();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchLead = async () => {
    try {
      setLoading(true);
      const data = await getLeadById(id);
      setLead(data.lead);
    } catch (error) {
      console.error("Error fetching lead:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to load lead."
      );
      navigate("/leads");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col justify-center items-center py-24 space-y-3">
          <div className="w-10 h-10 rounded-full border-4 border-brand-500/20 border-t-brand-600 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Prospect Intelligence...</p>
        </div>
      </Layout>
    );
  }

  if (!lead) {
    return (
      <Layout>
        <div className="text-center py-16">
          <h2 className="text-xl font-bold text-rose-600">Lead record not found</h2>
          <button
            onClick={() => navigate("/leads")}
            className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold"
          >
            Back to Directory
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Lead Profile Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-glow">
              {lead.name ? lead.name.charAt(0).toUpperCase() : "L"}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {lead.name}
                </h1>
                <StatusBadge status={lead.status} />
              </div>
              <p className="text-sm text-slate-500 font-medium mt-1">
                {lead.company || "Individual Client"} • Source: <span className="font-semibold text-slate-700">{lead.source}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/leads")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back</span>
            </button>
            <Link
              to={`/leads/edit/${lead._id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-glow transition-all"
            >
              <FaEdit className="text-xs" />
              <span>Edit Lead</span>
            </Link>
          </div>
        </div>

        {/* Detailed Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Email Address
            </span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm truncate">
              <FaEnvelope className="text-brand-500 text-xs flex-shrink-0" />
              <a href={`mailto:${lead.email}`} className="hover:underline truncate">
                {lead.email}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Phone Contact
            </span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
              <FaPhone className="text-brand-500 text-xs flex-shrink-0" />
              <a href={`tel:${lead.phone}`} className="hover:underline">
                {lead.phone}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Company
            </span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
              <FaBuilding className="text-brand-500 text-xs flex-shrink-0" />
              <span>{lead.company || "N/A"}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Assigned Account Manager
            </span>
            <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
              <FaUserCheck className="text-brand-500 text-xs flex-shrink-0" />
              <span>{lead.assignedTo?.fullName || "Unassigned"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up Section */}
      <FollowUpCard lead={lead} onUpdate={fetchLead} />

      {/* Notes & Activities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NotesSection leadId={lead._id} />
        <ActivityTimeline leadId={lead._id} />
      </div>
    </Layout>
  );
}

export default LeadDetails;