import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUserPlus, FaArrowLeft } from "react-icons/fa";

import Layout from "../components/layout/Layout";
import LeadForm from "../components/leads/LeadForm";

import { createLead } from "../services/leadService";

function AddLead() {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await createLead(formData);
      toast.success("Lead created successfully!");
      navigate("/leads");
    } catch (error) {
      console.error("Create Lead Error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to create lead."
      );
    }
  };

  return (
    <Layout>
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card mb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
            <FaUserPlus />
            <span>Lead Onboarding</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Create New Prospect Record
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Enter the customer contact details to add them into your pipeline.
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

      <LeadForm onSubmit={handleSubmit} />
    </Layout>
  );
}

export default AddLead;