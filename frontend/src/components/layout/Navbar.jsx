import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaBell,
  FaPlus,
  FaUserCircle,
  FaSignOutAlt,
  FaCog,
} from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Derive current page title dynamically from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("/dashboard")) return "Dashboard";
    if (path === "/leads") return "Leads Management";
    if (path === "/leads/new") return "Add New Lead";
    if (path.includes("/leads/edit")) return "Edit Lead";
    if (path.includes("/leads/")) return "Lead Details";
    if (path.includes("/followups")) return "Follow-up Tasks";
    if (path.includes("/settings")) return "Account Settings";
    return "Dashboard";
  };

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-8 py-4 flex justify-between items-center transition-all">
      {/* Title & Breadcrumbs */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
          {getPageTitle()}
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Real-time pipeline & lead activity intelligence
        </p>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Global Quick Search Bar */}
        <div className="relative hidden md:block">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search leads, emails..."
            onClick={() => navigate("/leads")}
            className="pl-9 pr-4 py-2 w-64 text-sm bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-brand-500 rounded-xl outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Action Button */}
        <Link
          to="/leads/new"
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-glow transition-all"
        >
          <FaPlus className="text-xs" />
          <span className="hidden sm:inline">Add Lead</span>
        </Link>

        {/* Notifications */}
        <button
          className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <FaBell className="text-lg" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-600 ring-2 ring-white animate-pulse" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-xl border border-slate-200/90 hover:bg-slate-50 transition-colors"
          >
            <span className="text-sm font-semibold text-slate-700 hidden lg:inline">
              {user?.fullName || "Account"}
            </span>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : "A"}
            </div>
          </button>

          {dropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {user?.fullName || "Admin User"}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user?.email || "admin@leadflow.com"}
                </p>
              </div>

              <Link
                to="/settings"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <FaCog className="text-slate-400" />
                Settings
              </Link>

              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors text-left"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;