import { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import {
  FaBolt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaGlobe,
  FaPaperPlane,
  FaCheckCircle,
  FaShieldAlt,
  FaClock,
  FaAward,
} from "react-icons/fa";
import api from "../services/api";

function PublicLead() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    source: "Website",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const { data } = await api.post("/public/leads", formData);

      if (data.success) {
        toast.success("Lead submitted successfully!");
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          source: "Website",
          message: "",
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to submit lead."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Header Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow">
            <FaBolt className="text-xl" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight">
              LeadFlow<span className="text-brand-500 font-extrabold">.</span>
            </h1>
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Enterprise Lead Portal
            </span>
          </div>
        </div>

        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all"
        >
          <FaShieldAlt className="text-brand-400" />
          <span>Employee Login</span>
        </Link>
      </header>

      {/* Main Body Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Value Prop Hero Column */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20">
            <FaAward />
            <span>Top-Rated Enterprise Solutions</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Transform Your Prospects Into Long-Term Partners.
          </h1>

          <p className="text-slate-400 text-base leading-relaxed">
            Ready to scale your business? Submit your details below to schedule an intake call with our enterprise solution advisors.
          </p>

          {/* Feature Bullets */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <FaCheckCircle className="text-sm" />
              </div>
              <span className="text-sm font-semibold text-slate-300">
                Rapid 15-Minute Response Guaranteed
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center border border-brand-500/20">
                <FaClock className="text-sm" />
              </div>
              <span className="text-sm font-semibold text-slate-300">
                Dedicated Solution Advisor Assigned To You
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
                <FaShieldAlt className="text-sm" />
              </div>
              <span className="text-sm font-semibold text-slate-300">
                100% Confidential Data Encryption
              </span>
            </div>
          </div>

          {/* Trust Metrics */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl font-extrabold text-white">99.9%</p>
              <p className="text-xs text-slate-500 font-medium">Uptime Guarantee</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">5,000+</p>
              <p className="text-xs text-slate-500 font-medium">Leads Captured</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white">&lt; 15m</p>
              <p className="text-xs text-slate-500 font-medium">Avg Response Time</p>
            </div>
          </div>
        </div>

        {/* Right Contact Form Card Column */}
        <div className="lg:col-span-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Request a Solution Consultation
              </h2>
              <p className="text-xs text-slate-400 font-medium mt-1">
                Fill out the form below and our pipeline specialists will reach out promptly.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-3xl border border-emerald-500/30">
                  <FaCheckCircle />
                </div>
                <h3 className="text-xl font-bold text-white">Thank You!</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto">
                  Your details have been registered into LeadFlow CRM. Our team will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-600 transition-all font-medium"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                      <input
                        type="email"
                        name="email"
                        placeholder="john@company.com"
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-600 transition-all font-medium"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+1 (555) 000-0000"
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-600 transition-all font-medium"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Company
                    </label>
                    <div className="relative">
                      <FaBuilding className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                      <input
                        type="text"
                        name="company"
                        placeholder="Acme Inc."
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-600 transition-all font-medium"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Source */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    How did you hear about us?
                  </label>
                  <div className="relative">
                    <FaGlobe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs pointer-events-none" />
                    <select
                      name="source"
                      className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-slate-300 transition-all font-medium cursor-pointer"
                      value={formData.source}
                      onChange={handleChange}
                    >
                      <option value="Website">Website Direct</option>
                      <option value="Facebook">Facebook Ads</option>
                      <option value="Instagram">Instagram</option>
                      <option value="LinkedIn">LinkedIn Network</option>
                      <option value="Referral">Client Referral</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Message / Business Requirements
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Tell us about your team size, timeline, or requirements..."
                    className="w-full p-3 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-600 transition-all font-medium"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold py-3 px-6 rounded-xl shadow-glow transition-all active:scale-95 disabled:opacity-50 text-xs mt-2"
                >
                  {loading ? (
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  ) : (
                    <>
                      <FaPaperPlane />
                      <span>Submit Details</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Built for{" "}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
          className="text-brand-400 hover:underline font-semibold"
        >
          Digital Heroes Training Task
        </a>{" "}
        • LeadFlow CRM Platform © 2026
      </footer>
    </div>
  );
}

export default PublicLead;