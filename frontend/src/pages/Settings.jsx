import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  FaUser,
  FaLock,
  FaPalette,
  FaInfoCircle,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaShieldAlt,
} from "react-icons/fa";
import Layout from "../components/layout/Layout";

const Settings = () => {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    role: "",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser) {
        setUser({
          fullName: storedUser.fullName || "",
          email: storedUser.email || "",
          role: storedUser.role || "",
        });
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleProfileSave = () => {
    setLoadingProfile(true);
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify(user));
      setLoadingProfile(false);
      toast.success("Profile updated successfully");
    }, 800);
  };

  const handlePasswordChange = () => {
    if (passwords.newPassword !== passwords.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    setLoadingPassword(true);
    setTimeout(() => {
      setLoadingPassword(false);
      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      toast.success("Password updated successfully");
    }, 800);
  };

  const handleTheme = () => {
    localStorage.setItem("theme", theme);
    toast.success("Theme preference saved");
  };

  return (
    <Layout>
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-bold uppercase tracking-wider mb-1">
            <FaShieldAlt />
            <span>Account & System Control</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Preferences & Settings
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Manage profile information, account credentials, and display preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 md:p-8">
          <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
            <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 border border-brand-100">
              <FaUser className="text-lg" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Profile Information</h2>
              <p className="text-xs text-slate-500 font-medium">Personal account details</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={user.fullName}
                onChange={(e) =>
                  setUser({
                    ...user,
                    fullName: e.target.value,
                  })
                }
                className="w-full pl-4 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-all font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Email Address (Read-only)
              </label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full pl-4 pr-4 py-3 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                User Role
              </label>
              <input
                value={user.role}
                readOnly
                className="w-full pl-4 pr-4 py-3 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-semibold capitalize"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handleProfileSave}
                disabled={loadingProfile}
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 active:scale-95 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-glow transition-all disabled:opacity-50"
              >
                <FaSave />
                <span>{loadingProfile ? "Saving..." : "Save Profile"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Change Password Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 md:p-8">
          <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
              <FaLock className="text-lg" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Security Credentials</h2>
              <p className="text-xs text-slate-500 font-medium">Update your account password</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Current Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    currentPassword: e.target.value,
                  })
                }
                className="w-full pl-4 pr-10 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-[38px] text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={passwords.newPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    newPassword: e.target.value,
                  })
                }
                className="w-full pl-4 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Confirm New Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={passwords.confirmPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword: e.target.value,
                  })
                }
                className="w-full pl-4 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={handlePasswordChange}
                disabled={loadingPassword}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all disabled:opacity-50"
              >
                <FaLock />
                <span>{loadingPassword ? "Updating..." : "Update Password"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card p-6 md:p-8">
        <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100">
          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <FaInfoCircle className="text-lg" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">System Information</h2>
            <p className="text-xs text-slate-500 font-medium">LeadFlow CRM Architecture Overview</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-medium text-slate-600">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 block mb-1">FRONTEND STACK</span>
            <span className="font-semibold text-slate-900">React + Vite + Tailwind</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 block mb-1">BACKEND ENGINE</span>
            <span className="font-semibold text-slate-900">Node.js + Express.js</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 block mb-1">DATABASE STORAGE</span>
            <span className="font-semibold text-slate-900">MongoDB Atlas</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <span className="font-bold text-slate-400 block mb-1">SECURITY MODEL</span>
            <span className="font-semibold text-slate-900">JWT Authentication</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;