import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEdit, FaArrowLeft } from "react-icons/fa";

import Layout from "../components/layout/Layout";
import LeadForm from "../components/leads/LeadForm";

import {
  getLeadById,
  updateLead,
} from "../services/leadService";

function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLead();
  }, []);

  const fetchLead = async () => {
    try {
      const data = await getLeadById(id);
      setLead(data.lead);
    } catch (error) {
      console.error("Fetch Lead Error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to load lead."
      );
      navigate("/leads");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      await updateLead(id, formData);
      toast.success("Lead updated successfully!");
      navigate("/leads");
    } catch (error) {
      console.error("Update Lead Error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to update lead."
      );
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col justify-center items-center py-24 space-y-3">
          <div className="w-10 h-10 rounded-full border-4 border-brand-500/20 border-t-brand-600 animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Lead Details...</p>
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
            Return to Leads
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card mb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
            <FaEdit />
            <span>Lead Modification</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Edit Lead: {lead.name}
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Update contact information, pipeline status, or lead acquisition source.
          </p>
        </div>

        <button
          onClick={() => navigate("/leads")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
        >
          <FaArrowLeft className="text-xs" />
          <span>Back to Directory</span>
        </button>
      </div>

      <LeadForm initialData={lead} onSubmit={handleSubmit} />
    </Layout>
  );
}

export default EditLead;