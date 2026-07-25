import { NavLink, useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaUsers,
  FaUserPlus,
  FaCog,
  FaCalendarCheck,
  FaBolt,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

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

  const menus = [
    {
      category: "Overview",
      items: [
        { name: "Dashboard", path: "/dashboard", icon: FaChartPie },
        { name: "Analytics", path: "/dashboard#analytics", icon: FaBolt },
      ],
    },
    {
      category: "Lead Management",
      items: [
        { name: "All Leads", path: "/leads", icon: FaUsers },
        { name: "Add New Lead", path: "/leads/new", icon: FaUserPlus },
        { name: "Follow-ups", path: "/followups", icon: FaCalendarCheck },
      ],
    },
    {
      category: "System",
      items: [
        { name: "Settings", path: "/settings", icon: FaCog },
      ],
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-slate-950 text-slate-300 min-h-screen flex flex-col border-r border-slate-800/80 select-none">
      {/* Brand Header */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-800/60">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow">
          <FaBolt className="text-xl" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight">
            LeadFlow<span className="text-brand-500 font-extrabold">.</span>
          </h1>
          <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Enterprise CRM
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
        {menus.map((group, idx) => (
          <div key={idx} className="space-y-2">
            <h2 className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {group.category}
            </h2>
            <div className="space-y-1">
              {group.items.map((menu) => {
                const Icon = menu.icon;
                return (
                  <NavLink
                    key={menu.path}
                    to={menu.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                        isActive
                          ? "bg-brand-600 text-white shadow-glow font-semibold"
                          : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/90"
                      }`
                    }
                  >
                    <Icon className="text-lg transition-transform group-hover:scale-110" />
                    <span>{menu.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User Profile Footer */}
      <div className="p-4 m-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : "A"}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-200 truncate">
              {user?.fullName || "Admin User"}
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1 capitalize truncate">
              <FaShieldAlt className="text-[10px] text-brand-400" />
              {user?.role || "Administrator"}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          title="Sign Out"
          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors flex-shrink-0"
        >
          <FaSignOutAlt className="text-base" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;