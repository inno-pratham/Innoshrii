"use client";

import { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  ShieldCheck,
  ShieldAlert,
  Key,
  Edit2,
  Trash2,
  Lock,
  Mail,
  User,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Loader2,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

interface AdminUserItem {
  id: number;
  username: string;
  email: string;
  name: string;
  role: "superadmin" | "admin";
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [currentUser, setCurrentUser] = useState<AdminUserItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState<AdminUserItem | null>(null);
  const [showEditModal, setShowEditModal] = useState<AdminUserItem | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<AdminUserItem | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    role: "admin",
    password: "",
    confirmPassword: "",
  });

  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [editData, setEditData] = useState({
    name: "",
    email: "",
    role: "admin",
  });

  const [submitting, setSubmitting] = useState(false);
  const [showPwdText, setShowPwdText] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const [usersRes, authRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/auth"),
      ]);

      if (usersRes.ok) {
        const data = await usersRes.json();
        setUsers(Array.isArray(data) ? data : []);
      }
      if (authRes.ok) {
        const authData = await authRes.json();
        if (authData.user) {
          setCurrentUser(authData.user);
        }
      }
    } catch (e) {
      console.error("Error fetching users:", e);
      showNotice("error", "Failed to query admin users from PostgreSQL.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const showNotice = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  // Add User
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showNotice("error", "Passwords do not match.");
      return;
    }
    if (formData.password.length < 6) {
      showNotice("error", "Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          username: formData.username,
          email: formData.email,
          role: formData.role,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create administrator");
      }

      showNotice("success", `Administrator account '${data.user.username}' created successfully.`);
      setShowAddModal(false);
      setFormData({
        name: "",
        username: "",
        email: "",
        role: "admin",
        password: "",
        confirmPassword: "",
      });
      fetchUsers();
    } catch (err: any) {
      showNotice("error", err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Update Password
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showPasswordModal) return;

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showNotice("error", "New passwords do not match.");
      return;
    }
    if (passwordData.newPassword.length < 6) {
      showNotice("error", "Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: showPasswordModal.id,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update password");
      }

      showNotice("success", `Password updated for '${showPasswordModal.username}'.`);
      setShowPasswordModal(null);
      setPasswordData({ newPassword: "", confirmPassword: "" });
    } catch (err: any) {
      showNotice("error", err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Edit User Profile
  const handleEditUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showEditModal) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: showEditModal.id,
          name: editData.name,
          email: editData.email,
          role: editData.role,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update administrator profile");
      }

      showNotice("success", `Updated profile for '${data.user.username}'.`);
      setShowEditModal(null);
      fetchUsers();
    } catch (err: any) {
      showNotice("error", err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete User
  const handleDeleteUser = async () => {
    if (!showDeleteModal) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/admin/users?id=${showDeleteModal.id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete administrator");
      }

      showNotice("success", data.message || "Administrator removed successfully.");
      setShowDeleteModal(null);
      fetchUsers();
    } catch (err: any) {
      showNotice("error", err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  const superadminCount = users.filter((u) => u.role === "superadmin").length;
  const adminCount = users.filter((u) => u.role === "admin").length;

  return (
    <div className="max-w-full space-y-5">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`p-3 text-xs flex items-center justify-between border ${
            notification.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-rose-50 text-rose-800 border-rose-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {notification.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span className="font-medium">{notification.message}</span>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="text-slate-400 hover:text-slate-700"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header & Main Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Admin Users &amp; Access Control</span>
            <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 border border-slate-200">
              {users.length} Active Accounts
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage authorized console credentials, assign role privileges, and rotate cryptographic passwords.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchUsers}
            className="h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Refresh Account Registry"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          {currentUser?.role === "superadmin" && (
            <button
              onClick={() => setShowAddModal(true)}
              className="h-8 px-3 text-xs font-medium text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Add Administrator</span>
            </button>
          )}
        </div>
      </div>

      {/* Key Metric Blocks */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Total Authorized Accounts
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-2 font-mono">
            {users.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">PostgreSQL Identity Store</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-purple-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
            <span>Superadministrators</span>
          </div>
          <div className="text-2xl font-bold text-purple-700 mt-2 font-mono">
            {superadminCount}
          </div>
          <div className="text-[11px] text-purple-600 mt-1">Full root &amp; credential control</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>Standard Admins</span>
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-2 font-mono">
            {adminCount}
          </div>
          <div className="text-[11px] text-blue-600 mt-1">Jobs, Inquiries &amp; Talent ops</div>
        </div>

        <div className="bg-white p-4 border border-slate-200/90 flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Security Standard</span>
          </div>
          <div className="text-sm font-bold text-emerald-700 mt-2 font-mono flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>BCRYPT + SALT (R=10)</span>
          </div>
          <div className="text-[11px] text-emerald-600 mt-1">HttpOnly session protection</div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 border border-slate-200 flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, username, email, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0066ff] transition-colors"
          />
        </div>
        <div className="text-[11px] font-mono text-slate-400">
          Showing {filteredUsers.length} of {users.length} accounts
        </div>
      </div>

      {/* Users Data Table */}
      <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-16 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#0066ff]" />
            <span className="text-xs font-mono">Loading administrator directory...</span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-16 text-center text-slate-500">
            <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <div className="font-semibold text-sm text-slate-700">No administrators found</div>
            <p className="text-xs text-slate-400 mt-1">Try clearing your search query.</p>
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <table className="w-full text-left border-collapse text-xs table-fixed">
              <colgroup>
                <col className="w-14" />
                <col className="w-[30%]" />
                <col className="w-[20%]" />
                <col className="w-[18%]" />
                <col className="w-[16%]" />
                <col className="w-28" />
              </colgroup>
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-mono uppercase tracking-wider text-[11px]">
                  <th className="py-2.5 px-3 font-semibold">ID</th>
                  <th className="py-2.5 px-3 font-semibold">User Details</th>
                  <th className="py-2.5 px-3 font-semibold">Username</th>
                  <th className="py-2.5 px-3 font-semibold">Role Privilege</th>
                  <th className="py-2.5 px-3 font-semibold">Created Date</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => {
                  const isCurrent = currentUser?.id === u.id;
                  const isSuper = u.role === "superadmin";
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="py-3 px-3 font-mono text-slate-400">
                        #{u.id}
                      </td>

                      <td className="py-3 px-3 overflow-hidden">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                            isSuper
                              ? "bg-purple-100 text-purple-700 border border-purple-200"
                              : "bg-blue-100 text-blue-700 border border-blue-200"
                          }`}>
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="overflow-hidden">
                            <div className="font-semibold text-slate-900 flex items-center gap-1.5 truncate">
                              <span className="truncate">{u.name}</span>
                              {isCurrent && (
                                <span className="text-[9px] font-mono px-1.5 py-0.2 bg-slate-900 text-white font-normal">
                                  YOU
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {u.email}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 font-mono text-slate-600 truncate">
                        @{u.username}
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2 py-0.5 border ${
                            isSuper
                              ? "bg-purple-50 text-purple-700 border-purple-200"
                              : "bg-blue-50 text-blue-700 border-blue-200"
                          }`}
                        >
                          <ShieldCheck className="w-3 h-3" />
                          <span className="capitalize">{u.role}</span>
                        </span>
                      </td>

                      <td className="py-3 px-3 font-mono text-[11px] text-slate-500">
                        {u.createdAt ? new Date(u.createdAt).toISOString().split("T")[0] : "—"}
                      </td>

                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Change Password Button */}
                          <button
                            onClick={() => {
                              setShowPasswordModal(u);
                              setPasswordData({ newPassword: "", confirmPassword: "" });
                            }}
                            className="p-1.5 text-slate-500 hover:text-[#0066ff] hover:bg-blue-50 transition-colors cursor-pointer"
                            title="Reset / Update Password"
                          >
                            <Key className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit Profile Button */}
                          {currentUser?.role === "superadmin" && (
                            <button
                              onClick={() => {
                                setShowEditModal(u);
                                setEditData({
                                  name: u.name,
                                  email: u.email,
                                  role: u.role,
                                });
                              }}
                              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                              title="Edit Administrator Details"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {/* Delete Button (Only for superadmin, cannot delete self) */}
                          {currentUser?.role === "superadmin" && !isCurrent && (
                            <button
                              onClick={() => setShowDeleteModal(u)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete Administrator"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL 1: ADD ADMINISTRATOR */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-md shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-1">
              <UserPlus className="w-4 h-4 text-[#0066ff]" />
              <span>Add New Administrator</span>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Create an account with encrypted password credentials and role permissions.
            </p>

            <form onSubmit={handleAddUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Username</label>
                  <input
                    type="text"
                    required
                    placeholder="johndoe"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Role Privilege</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-white"
                  >
                    <option value="admin">Admin (Operational)</option>
                    <option value="superadmin">Superadmin (Root)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  placeholder="john.doe@innoshri.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Min 6 characters"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Re-type password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium transition-colors flex items-center gap-1.5"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Create Administrator</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPDATE / RESET PASSWORD */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-sm shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowPasswordModal(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-1">
              <Key className="w-4 h-4 text-[#0066ff]" />
              <span>Update Password</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Set a new cryptographic password for <strong className="text-slate-800">@{showPasswordModal.username}</strong> ({showPasswordModal.name}).
            </p>

            <form onSubmit={handleUpdatePassword} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">New Password</label>
                <div className="relative">
                  <input
                    type={showPwdText ? "text" : "password"}
                    required
                    placeholder="Min 6 characters"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full pl-3 pr-8 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwdText(!showPwdText)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPwdText ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Confirm New Password</label>
                <input
                  type={showPwdText ? "text" : "password"}
                  required
                  placeholder="Re-type new password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(null)}
                  className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium transition-colors flex items-center gap-1.5"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save New Password</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: EDIT PROFILE */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-sm shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowEditModal(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-1">
              <Edit2 className="w-4 h-4 text-[#0066ff]" />
              <span>Edit Administrator Details</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Editing profile for <strong className="text-slate-800">@{showEditModal.username}</strong>
            </p>

            <form onSubmit={handleEditUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Role Privilege</label>
                <select
                  value={editData.role}
                  onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 focus:border-[#0066ff] focus:outline-none bg-white"
                >
                  <option value="admin">Admin (Operational)</option>
                  <option value="superadmin">Superadmin (Root)</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowEditModal(null)}
                  className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-[#0066ff] hover:bg-[#0052cc] text-white font-medium transition-colors flex items-center gap-1.5"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Profile</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: DELETE CONFIRMATION */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-sm shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowDeleteModal(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-rose-600 font-bold text-base mb-1">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>Confirm Account Removal</span>
            </div>
            <p className="text-xs text-slate-600 my-3 leading-relaxed">
              Are you sure you want to permanently revoke credentials and delete administrator{" "}
              <strong className="text-slate-900">{showDeleteModal.name}</strong> (@{showDeleteModal.username})?
              This action cannot be undone.
            </p>

            <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowDeleteModal(null)}
                className="px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteUser}
                disabled={submitting}
                className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-medium transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Permanently Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
