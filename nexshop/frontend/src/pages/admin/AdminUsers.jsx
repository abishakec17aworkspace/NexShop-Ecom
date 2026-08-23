import React, { useEffect, useState } from "react";
import { Search, Eye, UserCog, Trash2, X, Mail, Phone, MapPin, Calendar, Heart } from "lucide-react";
import api, { getApiErrorMessage } from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const AdminUsers = () => {
  const { showToast } = useToast();
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewUser, setViewUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users", {
        params: {
          search: search || undefined,
          role: roleFilter !== "All" ? roleFilter : undefined,
          status: statusFilter !== "All" ? statusFilter : undefined,
        },
      });
      setUsers(data);
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(fetchUsers, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, roleFilter, statusFilter]);

  const toggleSuspend = async (u) => {
    const nextStatus = u.status === "active" ? "suspended" : "active";
    try {
      await api.put(`/users/${u._id}`, { status: nextStatus });
      setUsers((prev) =>
        prev.map((x) => (x._id === u._id ? { ...x, status: nextStatus } : x))
      );
      showToast(
        `User ${nextStatus === "suspended" ? "suspended" : "activated"}`,
        "success"
      );
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    }
  };

  const handleDelete = async (u) => {
    if (u.role === "admin") return;
    if (!window.confirm(`Delete user ${u.name}? This cannot be undone.`)) return;
    try {
      await api.delete(`/users/${u._id}`);
      setUsers((prev) => prev.filter((x) => x._id !== u._id));
      showToast("User deleted", "success");
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    }
  };

  const adminCount = users.filter((u) => u.role === "admin").length;
  const activeCount = users.filter((u) => u.status === "active").length;
  const suspendedCount = users.filter((u) => u.status === "suspended").length;

  if (loading && users.length === 0) return <Loader full />;

  return (
    <div>
      <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            User{" "}
            <span className="font-script text-gold-400 text-3xl">
              Management
            </span>
          </h1>
          <p className="text-sm text-slate-400">
            {users.length} registered accounts
          </p>
        </div>
        <div className="flex gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-accent-600/20 text-accent-300">
            {adminCount} Admin
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400">
            {activeCount} Active
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-500/20 text-rose-400">
            {suspendedCount} Suspended
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="input-field pl-10"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="input-field w-auto"
        >
          <option value="All">All Roles</option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field w-auto"
        >
          <option value="All">All Statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      <div className="card-surface rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[750px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-medium">User</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Joined</th>
              <th className="px-5 py-3 font-medium">Wishlist</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u._id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {u.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate max-w-[160px]">
                        {u.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate max-w-[160px]">
                        {u.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      u.role === "admin"
                        ? "bg-accent-600/20 text-accent-300"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {u.role === "admin" ? "Admin" : "Customer"}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      u.status === "active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-rose-500/20 text-rose-400"
                    }`}
                  >
                    {u.status === "active" ? "Active" : "Suspended"}
                  </span>
                </td>
                <td className="px-5 py-3 text-slate-400">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className="px-5 py-3 text-slate-400">
                  {u.wishlist?.length || 0} items
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => setViewUser(u)}
                      className="p-1.5 text-slate-400 hover:text-accent-400"
                      title="View profile"
                    >
                      <Eye size={15} />
                    </button>
                    {u.role !== "admin" && (
                      <button
                        onClick={() => toggleSuspend(u)}
                        className="p-1.5 text-slate-400 hover:text-amber-400"
                        title="Suspend/Activate user"
                      >
                        <UserCog size={15} />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(u)}
                      disabled={u.role === "admin" || u._id === currentUser?._id}
                      className="p-1.5 text-slate-400 hover:text-rose-400 disabled:opacity-30 disabled:cursor-not-allowed"
                      title={
                        u.role === "admin"
                          ? "Admin accounts cannot be deleted"
                          : "Delete user"
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500 mt-3">
        Suspend/Activate user · Delete (non-admin only) · Admin accounts
        cannot be deleted
      </p>

      {viewUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card-surface rounded-2xl w-full max-w-md bg-ink-900">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-white">User Profile</h2>
              <button
                onClick={() => setViewUser(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-500 to-rose-500 flex items-center justify-center text-white text-lg font-bold">
                  {viewUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-white">{viewUser.name}</p>
                  <p className="text-xs text-slate-500">{viewUser.email}</p>
                  <div className="flex gap-1.5 mt-1.5">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        viewUser.role === "admin"
                          ? "bg-accent-600/20 text-accent-300"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {viewUser.role === "admin" ? "Admin" : "Customer"}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        viewUser.status === "active"
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-rose-500/20 text-rose-400"
                      }`}
                    >
                      {viewUser.status === "active" ? "Active" : "Suspended"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-ink-800/60 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500 mb-1 flex items-center gap-1.5">
                    <Mail size={11} /> Email
                  </p>
                  <p className="text-sm text-white truncate">
                    {viewUser.email}
                  </p>
                </div>
                <div className="bg-ink-800/60 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500 mb-1 flex items-center gap-1.5">
                    <Phone size={11} /> Phone
                  </p>
                  <p className="text-sm text-white">
                    {viewUser.phone || "—"}
                  </p>
                </div>
                <div className="bg-ink-800/60 rounded-lg p-3 col-span-2">
                  <p className="text-[11px] text-slate-500 mb-1 flex items-center gap-1.5">
                    <MapPin size={11} /> Address
                  </p>
                  <p className="text-sm text-white">
                    {viewUser.address?.street
                      ? `${viewUser.address.street}, ${viewUser.address.city}, ${viewUser.address.state} ${viewUser.address.zip}`
                      : "No address provided"}
                  </p>
                </div>
                <div className="bg-ink-800/60 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500 mb-1 flex items-center gap-1.5">
                    <Calendar size={11} /> Joined
                  </p>
                  <p className="text-sm text-white">
                    {new Date(viewUser.createdAt).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" }
                    )}
                  </p>
                </div>
                <div className="bg-ink-800/60 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500 mb-1 flex items-center gap-1.5">
                    <Heart size={11} /> Wishlist
                  </p>
                  <p className="text-sm text-white">
                    {viewUser.wishlist?.length || 0} items
                  </p>
                </div>
              </div>

              <button
                onClick={() => setViewUser(null)}
                className="btn-outline w-full mt-6"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
