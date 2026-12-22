import React, { useEffect, useState } from "react";
import {
  Search,
  Eye,
  UserCog,
  Trash2,
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  Users,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import api, { getApiErrorMessage } from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitial = (name) =>
  name?.trim()?.charAt(0)?.toUpperCase() || "U";

const AdminUsers = () => {
  const { showToast } = useToast();
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [viewUser, setViewUser] = useState(null);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [deletingUserId, setDeletingUserId] = useState(null);

  // =====================================================
  // FETCH USERS
  // =====================================================

  const fetchUsers = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const { data } = await api.get("/users", {
        params: {
          search: search.trim() || undefined,
          role: roleFilter !== "All" ? roleFilter : undefined,
          status: statusFilter !== "All" ? statusFilter : undefined,
        },
      });

      const fetchedUsers = Array.isArray(data)
        ? data
        : data?.users || [];

      setUsers(fetchedUsers);

      // Keep the profile modal synchronized with refreshed data.
      setViewUser((current) => {
        if (!current) return null;

        return (
          fetchedUsers.find((user) => user._id === current._id) || current
        );
      });
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Debounce search and filter requests.
  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchUsers();
    }, 300);

    return () => clearTimeout(timeout);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, roleFilter, statusFilter]);

  // =====================================================
  // SUSPEND / ACTIVATE USER
  // =====================================================

  const toggleSuspend = async (user) => {
    if (user.role === "admin") return;

    const nextStatus =
      user.status === "active" ? "suspended" : "active";

    const previousUsers = users;

    setUpdatingUserId(user._id);

    // Optimistic update.
    setUsers((prev) =>
      prev.map((item) =>
        item._id === user._id
          ? { ...item, status: nextStatus }
          : item
      )
    );

    setViewUser((current) =>
      current?._id === user._id
        ? { ...current, status: nextStatus }
        : current
    );

    try {
      await api.put(`/users/${user._id}`, {
        status: nextStatus,
      });

      showToast(
        nextStatus === "suspended"
          ? "User suspended successfully"
          : "User activated successfully",
        "success"
      );
    } catch (err) {
      setUsers(previousUsers);

      setViewUser((current) => {
        if (!current || current._id !== user._id) return current;

        const previousUser = previousUsers.find(
          (item) => item._id === user._id
        );

        return previousUser || current;
      });

      showToast(getApiErrorMessage(err), "error");
    } finally {
      setUpdatingUserId(null);
    }
  };

  // =====================================================
  // DELETE USER
  // =====================================================

  const handleDelete = async (user) => {
    const isCurrentUser =
      user._id === currentUser?._id ||
      user._id === currentUser?.id;

    if (user.role === "admin" || isCurrentUser) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name || "this user"}? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingUserId(user._id);

    try {
      await api.delete(`/users/${user._id}`);

      setUsers((prev) =>
        prev.filter((item) => item._id !== user._id)
      );

      setViewUser((current) =>
        current?._id === user._id ? null : current
      );

      showToast("User deleted successfully", "success");
    } catch (err) {
      showToast(getApiErrorMessage(err), "error");
    } finally {
      setDeletingUserId(null);
    }
  };

  // =====================================================
  // SUMMARY
  // =====================================================

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const activeCount = users.filter(
    (user) => user.status === "active"
  ).length;

  const suspendedCount = users.filter(
    (user) => user.status === "suspended"
  ).length;

  const customerCount = users.filter(
    (user) => user.role !== "admin"
  ).length;

  const isCurrentUser = (user) =>
    user._id === currentUser?._id ||
    user._id === currentUser?.id;

  // =====================================================
  // INITIAL LOADING
  // =====================================================

  if (loading && users.length === 0) {
    return <Loader full />;
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="space-y-6 text-[#f3f1eb]">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={18} className="text-[#e9e6dd]" />

            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
              User Management
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#929087]">
            Manage customer accounts, permissions and access.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchUsers(true)}
          disabled={refreshing}
          title="Refresh users"
          className="h-10 w-10 flex items-center justify-center rounded-xl border border-[#30302d] bg-[#181817] text-[#aaa69a] hover:text-white hover:border-[#77776f] transition disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={refreshing ? "animate-spin" : ""}
          />
        </button>
      </div>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#929087]">
              Total Accounts
            </p>

            <Users size={15} className="text-[#aaa69a]" />
          </div>

          <p className="mt-2 text-xl font-semibold text-[#f3f1eb]">
            {users.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#929087]">
              Customers
            </p>

            <Users size={15} className="text-[#aaa69a]" />
          </div>

          <p className="mt-2 text-xl font-semibold text-[#f3f1eb]">
            {customerCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#929087]">
              Active Accounts
            </p>

            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>

          <p className="mt-2 text-xl font-semibold text-emerald-400">
            {activeCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#30302d] bg-[#181817] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#929087]">
              Suspended
            </p>

            <span className="h-2 w-2 rounded-full bg-rose-400" />
          </div>

          <p className="mt-2 text-xl font-semibold text-rose-400">
            {suspendedCount}
          </p>
        </div>
      </div>

      {/* =================================================
          SEARCH AND FILTERS
      ================================================= */}

      <div className="rounded-2xl border border-[#30302d] bg-[#181817] p-3 sm:p-4">
        <div className="flex flex-col lg:flex-row gap-3">

          {/* SEARCH */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77776f]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full h-10 rounded-xl border border-[#30302d] bg-[#222220] pl-10 pr-4 text-sm text-[#f3f1eb] placeholder:text-[#77776f] outline-none focus:border-[#77776f] transition"
            />
          </div>

          {/* ROLE FILTER */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#30302d] bg-[#222220] px-3 text-sm text-[#e5e5df] outline-none focus:border-[#77776f]"
          >
            <option value="All">All Roles</option>
            <option value="admin">Admin</option>
            <option value="customer">Customer</option>
          </select>

          {/* STATUS FILTER */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#30302d] bg-[#222220] px-3 text-sm text-[#e5e5df] outline-none focus:border-[#77776f]"
          >
            <option value="All">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <div className="flex items-center justify-between mt-3 px-1">
          <p className="text-[11px] text-[#85857e]">
            {users.length} matching account{users.length !== 1 ? "s" : ""}
          </p>

          {(search || roleFilter !== "All" || statusFilter !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setRoleFilter("All");
                setStatusFilter("All");
              }}
              className="text-[11px] font-medium text-[#c4c1b8] hover:text-white transition"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* =================================================
          USERS TABLE
      ================================================= */}

      {users.length === 0 ? (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] py-20 text-center">
          <Users
            size={30}
            className="mx-auto mb-3 text-[#77776f]"
          />

          <p className="text-sm font-medium text-[#e5e5df]">
            No users found
          </p>

          <p className="mt-1 text-xs text-[#85857e]">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#30302d] bg-[#181817] overflow-hidden">

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm">

              <thead>
                <tr className="border-b border-[#30302d] bg-[#1c1c1a] text-left text-[10px] uppercase tracking-wider text-[#85857e]">
                  <th className="px-5 py-4 font-medium">
                    User
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Role
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Status
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Joined
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Wishlist
                  </th>

                  <th className="px-5 py-4 font-medium text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-[#30302d]/70 last:border-0 hover:bg-white/[0.02] transition"
                  >

                    {/* USER */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        <div className="h-10 w-10 shrink-0 rounded-full border border-[#30302d] bg-[#222220] flex items-center justify-center text-sm font-semibold text-[#e9e6dd]">
                          {getInitial(user.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[170px] truncate text-sm font-medium text-[#f3f1eb]">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="max-w-[170px] truncate text-[11px] text-[#85857e] mt-1">
                            {user.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* ROLE */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          user.role === "admin"
                            ? "border-[#77776f]/30 bg-[#e9e6dd]/10 text-[#e9e6dd]"
                            : "border-[#30302d] bg-[#222220] text-[#c4c1b8]"
                        }`}
                      >
                        {user.role === "admin" && (
                          <ShieldCheck size={11} />
                        )}

                        {user.role === "admin" ? "Admin" : "Customer"}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                          user.status === "active"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-rose-500/20 bg-rose-500/10 text-rose-400"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            user.status === "active"
                              ? "bg-emerald-400"
                              : "bg-rose-400"
                          }`}
                        />

                        {user.status === "active"
                          ? "Active"
                          : "Suspended"}
                      </span>
                    </td>

                    {/* JOINED */}
                    <td className="px-5 py-4 text-xs text-[#aaa69a]">
                      {formatDate(user.createdAt)}
                    </td>

                    {/* WISHLIST */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-[#aaa69a]">
                        <Heart size={13} className="text-[#85857e]" />

                        {user.wishlist?.length || 0}
                      </div>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">

                        {/* VIEW */}
                        <button
                          type="button"
                          onClick={() => setViewUser(user)}
                          title="View profile"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-white transition"
                        >
                          <Eye size={15} />
                        </button>

                        {/* SUSPEND / ACTIVATE */}
                        {user.role !== "admin" && (
                          <button
                            type="button"
                            onClick={() => toggleSuspend(user)}
                            disabled={updatingUserId === user._id}
                            title={
                              user.status === "active"
                                ? "Suspend user"
                                : "Activate user"
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-amber-500/10 hover:text-amber-400 transition disabled:opacity-40"
                          >
                            {updatingUserId === user._id ? (
                              <RefreshCw
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <UserCog size={15} />
                            )}
                          </button>
                        )}

                        {/* DELETE */}
                        <button
                          type="button"
                          onClick={() => handleDelete(user)}
                          disabled={
                            user.role === "admin" ||
                            isCurrentUser(user) ||
                            deletingUserId === user._id
                          }
                          title={
                            user.role === "admin"
                              ? "Admin accounts cannot be deleted"
                              : isCurrentUser(user)
                                ? "You cannot delete your own account"
                                : "Delete user"
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-rose-500/10 hover:text-rose-400 transition disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          {deletingUserId === user._id ? (
                            <RefreshCw
                              size={14}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#30302d] px-5 py-3">
            <p className="text-[11px] text-[#85857e]">
              Showing {users.length} account{users.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      )}

      {/* =================================================
          FOOTNOTE
      ================================================= */}

      <p className="text-[11px] text-[#77776f]">
        Admin accounts are protected. You cannot delete your own account.
      </p>

      {/* =================================================
          USER PROFILE MODAL
      ================================================= */}

      {viewUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5"
          onClick={() => setViewUser(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#30302d] bg-[#181817] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#30302d] bg-[#181817]/95 backdrop-blur-md px-5 sm:px-6 py-4">
              <div>
                <h2 className="text-sm font-semibold text-[#f3f1eb]">
                  User Profile
                </h2>

                <p className="mt-1 text-[11px] text-[#85857e]">
                  Account information and activity.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewUser(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#929087] hover:bg-[#222220] hover:text-white transition"
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">

              {/* PROFILE HEADER */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#30302d] bg-[#222220] text-xl font-semibold text-[#e9e6dd]">
                  {getInitial(viewUser.name)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold text-[#f3f1eb]">
                    {viewUser.name || "Unnamed User"}
                  </p>

                  <p className="mt-1 truncate text-xs text-[#85857e]">
                    {viewUser.email || "No email"}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-2">

                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                        viewUser.role === "admin"
                          ? "border-[#77776f]/30 bg-[#e9e6dd]/10 text-[#e9e6dd]"
                          : "border-[#30302d] bg-[#222220] text-[#c4c1b8]"
                      }`}
                    >
                      {viewUser.role === "admin" ? "Admin" : "Customer"}
                    </span>

                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                        viewUser.status === "active"
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                          : "border-rose-500/20 bg-rose-500/10 text-rose-400"
                      }`}
                    >
                      {viewUser.status === "active"
                        ? "Active"
                        : "Suspended"}
                    </span>
                  </div>
                </div>
              </div>

              {/* PROFILE DETAILS */}
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[#85857e]">
                  Account Information
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {/* EMAIL */}
                  <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#85857e]">
                      <Mail size={12} />
                      Email Address
                    </p>

                    <p className="break-all text-xs text-[#e5e5df]">
                      {viewUser.email || "Not provided"}
                    </p>
                  </div>

                  {/* PHONE */}
                  <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#85857e]">
                      <Phone size={12} />
                      Phone Number
                    </p>

                    <p className="text-xs text-[#e5e5df]">
                      {viewUser.phone || "Not provided"}
                    </p>
                  </div>

                  {/* ADDRESS */}
                  <div className="sm:col-span-2 rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#85857e]">
                      <MapPin size={12} />
                      Address
                    </p>

                    <p className="text-xs leading-6 text-[#e5e5df]">
                      {[
                        viewUser.address?.street,
                        viewUser.address?.city,
                        viewUser.address?.state,
                        viewUser.address?.zip,
                        viewUser.address?.country,
                      ]
                        .filter(Boolean)
                        .join(", ") || "No address provided"}
                    </p>
                  </div>

                  {/* JOINED */}
                  <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#85857e]">
                      <Calendar size={12} />
                      Joined Date
                    </p>

                    <p className="text-xs text-[#e5e5df]">
                      {formatDate(viewUser.createdAt)}
                    </p>
                  </div>

                  {/* WISHLIST */}
                  <div className="rounded-xl border border-[#30302d] bg-[#222220]/50 p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#85857e]">
                      <Heart size={12} />
                      Wishlist
                    </p>

                    <p className="text-xs text-[#e5e5df]">
                      {viewUser.wishlist?.length || 0} saved items
                    </p>
                  </div>
                </div>
              </div>

              {/* MODAL ACTIONS */}
              <div className="flex flex-col sm:flex-row gap-3 border-t border-[#30302d] pt-5">

                {viewUser.role !== "admin" && (
                  <button
                    type="button"
                    onClick={() => toggleSuspend(viewUser)}
                    disabled={updatingUserId === viewUser._id}
                    className="flex-1 rounded-xl border border-[#30302d] bg-[#222220] px-4 py-3 text-xs font-semibold text-[#e5e5df] hover:border-[#77776f] transition disabled:opacity-50"
                  >
                    {updatingUserId === viewUser._id
                      ? "Updating..."
                      : viewUser.status === "active"
                        ? "Suspend Account"
                        : "Activate Account"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setViewUser(null)}
                  className="flex-1 rounded-xl bg-[#e9e6dd] px-4 py-3 text-xs font-semibold text-[#101010] hover:bg-white transition"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;