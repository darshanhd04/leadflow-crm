import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaUserPlus, FaUsers, FaSearch } from "react-icons/fa";

import Layout from "../components/layout/Layout";
import LeadTable from "../components/leads/LeadTable";
import LeadSearch from "../components/leads/LeadSearch";
import Pagination from "../components/common/Pagination";

import {
  getAllLeads,
  deleteLead,
} from "../services/leadService";

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [page, setPage] = useState(1);
  const limit = 10;

  const [totalLeads, setTotalLeads] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchLeads();
  }, [page, searchTerm, statusFilter, sourceFilter, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [searchTerm, statusFilter, sourceFilter, sortBy]);

  const fetchLeads = async () => {
    try {
      setLoading(true);

      const response = await getAllLeads({
        page,
        limit,
        search: searchTerm,
        status: statusFilter,
        source: sourceFilter,
        sort: sortBy,
      });

      if (response.success) {
        setLeads(response.leads || []);
        setTotalLeads(response.total || 0);
        setTotalPages(response.pages || 1);
      } else {
        toast.error(response.message || "Failed to fetch leads.");
      }
    } catch (error) {
      console.error("Fetch Leads Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch leads."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (!confirmDelete) return;

    try {
      await deleteLead(id);

      toast.success("Lead deleted successfully.");

      if (leads.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        fetchLeads();
      }
    } catch (error) {
      console.error("Delete Lead Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete lead."
      );
    }
  };

  return (
    <Layout>
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
            <FaUsers />
            <span>Lead Database</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Customer Leads Directory
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Search, filter, and track status transitions across all prospect contacts.
          </p>
        </div>

        <Link
          to="/leads/new"
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 active:scale-95 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-glow transition-all"
        >
          <FaUserPlus />
          <span>Add New Lead</span>
        </Link>
      </div>

      {/* Filter & Search Toolbar */}
      <LeadSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sourceFilter={sourceFilter}
        setSourceFilter={setSourceFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Leads Table & State */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Showing {leads.length} of {totalLeads} total leads
          </p>
          <p className="text-xs font-medium text-slate-400">
            Page {page} of {totalPages}
          </p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-16 text-center">
            <div className="w-10 h-10 rounded-full border-4 border-brand-500/20 border-t-brand-600 animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-500">Fetching lead records...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-16 text-center max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-4 text-xl border border-brand-100">
              <FaSearch />
            </div>
            <h2 className="text-lg font-bold text-slate-900">No leads found</h2>
            <p className="text-xs text-slate-500 mt-1 mb-6">
              No matching customer records found for your current search criteria.
            </p>
            <Link
              to="/leads/new"
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-glow transition-all"
            >
              <FaUserPlus />
              <span>Add Your First Lead</span>
            </Link>
          </div>
        ) : (
          <>
            <LeadTable leads={leads} onDelete={handleDelete} />
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </Layout>
  );
}

export default Leads;