import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaBolt, FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaShieldAlt, FaChartLine, FaUsers, FaArrowRight } from "react-icons/fa";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      setLoading(true);

      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? { fullName: formData.fullName, email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password };

      const res = await api.post(endpoint, payload);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ||
          (isRegister ? "Registration failed. Email may already exist." : "Invalid credentials. Please check your email and password.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row font-sans text-slate-100 selection:bg-brand-500 selection:text-white">
      {/* Left Branding Column */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 border-r border-slate-800/80">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,113,254,0.25),rgba(255,255,255,0))] pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow">
            <FaBolt className="text-xl" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight">
              LeadFlow<span className="text-brand-500 font-extrabold">.</span>
            </h1>
            <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Enterprise CRM Platform
            </span>
          </div>
        </div>

        {/* Center Hero Feature Highlights */}
        <div className="relative z-10 my-12 space-y-8 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-400/30">
            <FaShieldAlt />
            <span>Secure Enterprise Portal</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Accelerate revenue growth with intelligent lead management.
          </h2>

          <div className="space-y-4 text-slate-300 text-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-brand-400 mt-0.5">
                <FaChartLine />
              </div>
              <div>
                <p className="font-semibold text-white">Pipeline Analytics</p>
                <p className="text-xs text-slate-400">Track deal stages, conversion rates, and acquisition channels in real-time.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-brand-400 mt-0.5">
                <FaUsers />
              </div>
              <div>
                <p className="font-semibold text-white">Automated Task Scheduling</p>
                <p className="text-xs text-slate-400">Never miss a follow-up with integrated reminders and activity logs.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Credit */}
        <div className="relative z-10 text-xs text-slate-500">
          Built for Digital Heroes Training Task • LeadFlow CRM © 2026
        </div>
      </div>

      {/* Right Form Column */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-slate-900/60 backdrop-blur-md">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl space-y-6">
          {/* Tab Switcher */}
          <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => { setIsRegister(false); setErrorMsg(""); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                !isRegister ? "bg-brand-600 text-white shadow-glow" : "text-slate-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsRegister(true); setErrorMsg(""); }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                isRegister ? "bg-brand-600 text-white shadow-glow" : "text-slate-400 hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>

            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                {isRegister ? "Create a new account" : "Sign in to your account"}
              </h2>
              <p className="text-xs text-slate-400 font-medium mt-1">
                {isRegister
                  ? "Fill in your details below to register as a new user."
                  : "Enter your registered credentials to access the CRM."}
              </p>
            </div>

            {/* Quick Demo Credentials Banner */}
            {!isRegister && (
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Available Test Accounts (Password: <code className="text-brand-400">123456</code>)
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ email: "darshan@example.com", password: "123456" })}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white hover:border-brand-500 transition-all"
                  >
                    darshan@example.com
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ email: "admin@gmail.com", password: "123456" })}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white hover:border-brand-500 transition-all"
                  >
                    admin@gmail.com
                  </button>
                </div>
              </div>
            )}


          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Darshan H D"
                    className="w-full pl-10 pr-4 py-3 text-sm bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-500 transition-all"
                    value={formData.fullName}
                    onChange={handleChange}
                    required={isRegister}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Work Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input
                  type="email"
                  name="email"
                  placeholder="darshan@example.com"
                  className="w-full pl-10 pr-4 py-3 text-sm bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-500 transition-all"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 text-sm bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-white placeholder:text-slate-500 transition-all"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold py-3.5 px-6 rounded-xl shadow-glow transition-all active:scale-95 disabled:opacity-50 text-sm mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <span>{isRegister ? "Create Account & Sign In" : "Sign In to Dashboard"}</span>
                  <FaArrowRight className="text-xs" />
                </>
              )}
            </button>
          </form>

          {/* Toggle helper text */}
          <div className="text-center text-xs text-slate-400">
            {isRegister ? (
              <span>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => { setIsRegister(false); setErrorMsg(""); }}
                  className="text-brand-400 font-semibold hover:underline"
                >
                  Sign In
                </button>
              </span>
            ) : (
              <span>
                New user? Click{" "}
                <button
                  type="button"
                  onClick={() => { setIsRegister(true); setErrorMsg(""); }}
                  className="text-brand-400 font-semibold hover:underline"
                >
                  Create Account
                </button>{" "}
                to register your email.
              </span>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-center">
            <Link
              to="/"
              className="text-xs font-medium text-slate-400 hover:text-brand-400 transition-colors"
            >
              ← Go to Public Contact Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
