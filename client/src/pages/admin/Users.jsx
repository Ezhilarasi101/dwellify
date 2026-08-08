import { useEffect, useState } from "react";
import {
  Users as UsersIcon,
  Search,
  UserCheck,
  UserX,
  Trash2,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import api from "@/services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/users");

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load users"
        );
      }

      setUsers(response.data.data?.users || []);
    } catch (error) {
      console.error("ADMIN USERS ERROR:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleStatusChange = async (
    user
  ) => {
    const newStatus = !user.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? "activate" : "deactivate"
      } ${user.name}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(user._id);

      const response = await api.patch(
        `/admin/users/${user._id}/status`,
        {
          isActive: newStatus,
        }
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to update user"
        );
      }

      setUsers((current) =>
        current.map((item) =>
          item._id === user._id
            ? {
                ...item,
                isActive: newStatus,
              }
            : item
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to update user"
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleDelete = async (user) => {
    if (user.role === "admin") {
      alert("Admin accounts cannot be deleted.");
      return;
    }

    const confirmed = window.confirm(
      `Delete ${user.name}'s account permanently?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(user._id);

      const response = await api.delete(
        `/admin/users/${user._id}`
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to delete user"
        );
      }

      setUsers((current) =>
        current.filter(
          (item) => item._id !== user._id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete user"
      );
    } finally {
      setActionLoading("");
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      user.phone
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "all" ||
      user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
              <UsersIcon size={21} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Admin Panel
              </p>

              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                Users
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Manage buyer, seller and administrator accounts.
          </p>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* Error */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Controls */}

        <div className="rounded-2xl border border-slate-200 bg-white p-4">

          <div className="flex flex-col gap-3 md:flex-row">

            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search by name, email or phone..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-slate-400"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) =>
                setRoleFilter(event.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-slate-400"
            >
              <option value="all">
                All roles
              </option>

              <option value="buyer">
                Buyers
              </option>

              <option value="seller">
                Sellers
              </option>

              <option value="admin">
                Admins
              </option>
            </select>

          </div>

          <div className="mt-4 text-xs text-slate-400">
            Showing {filteredUsers.length} of{" "}
            {users.length} users
          </div>

        </div>

        {/* Loading */}

        {loading ? (
          <div className="flex min-h-80 items-center justify-center">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Loader2
                size={20}
                className="animate-spin"
              />
              Loading users...
            </div>
          </div>
        ) : filteredUsers.length === 0 ? (
          /* Empty */

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <UsersIcon
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-950">
              No users found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or role filter.
            </p>

          </div>
        ) : (
          /* Desktop table */

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">

            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px]">

                <thead className="border-b border-slate-200 bg-slate-50">

                  <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">

                    <th className="px-6 py-4">
                      User
                    </th>

                    <th className="px-6 py-4">
                      Role
                    </th>

                    <th className="px-6 py-4">
                      Phone
                    </th>

                    <th className="px-6 py-4">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredUsers.map((user) => {

                    const isAdmin =
                      user.role === "admin";

                    const isLoading =
                      actionLoading === user._id;

                    return (
                      <tr
                        key={user._id}
                        className="transition hover:bg-slate-50"
                      >

                        {/* User */}

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">
                              {user.name
                                ?.charAt(0)
                                ?.toUpperCase() || "U"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-900">
                                {user.name}
                              </p>

                              <p className="mt-0.5 text-xs text-slate-500">
                                {user.email}
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* Role */}

                        <td className="px-6 py-5">

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                              isAdmin
                                ? "bg-purple-50 text-purple-700"
                                : user.role === "seller"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >

                            {isAdmin && (
                              <ShieldCheck
                                size={13}
                              />
                            )}

                            {user.role}

                          </span>

                        </td>

                        {/* Phone */}

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {user.phone || "—"}
                        </td>

                        {/* Status */}

                        <td className="px-6 py-5">

                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                              user.isActive
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >

                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                user.isActive
                                  ? "bg-emerald-500"
                                  : "bg-red-500"
                              }`}
                            />

                            {user.isActive
                              ? "Active"
                              : "Inactive"}

                          </span>

                        </td>

                        {/* Actions */}

                        <td className="px-6 py-5">

                          <div className="flex justify-end gap-2">

                            {!isAdmin && (
                              <>
                                <button
                                  type="button"
                                  disabled={isLoading}
                                  onClick={() =>
                                    handleStatusChange(
                                      user
                                    )
                                  }
                                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                    user.isActive
                                      ? "border border-red-100 text-red-600 hover:bg-red-50"
                                      : "border border-emerald-100 text-emerald-600 hover:bg-emerald-50"
                                  }`}
                                >
                                  {isLoading ? (
                                    <Loader2
                                      size={14}
                                      className="animate-spin"
                                    />
                                  ) : user.isActive ? (
                                    <UserX size={14} />
                                  ) : (
                                    <UserCheck size={14} />
                                  )}

                                  {user.isActive
                                    ? "Deactivate"
                                    : "Activate"}
                                </button>

                                <button
                                  type="button"
                                  disabled={isLoading}
                                  onClick={() =>
                                    handleDelete(
                                      user
                                    )
                                  }
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                  aria-label="Delete user"
                                >
                                  <Trash2
                                    size={15}
                                  />
                                </button>
                              </>
                            )}

                            {isAdmin && (
                              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
                                <ShieldCheck
                                  size={14}
                                />
                                Protected
                              </span>
                            )}

                          </div>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default Users;