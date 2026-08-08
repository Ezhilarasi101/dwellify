import { useEffect, useState } from "react";
import {
  Store,
  Search,
  UserCheck,
  UserX,
  Trash2,
  Loader2,
  Building2,
  Mail,
  Phone,
} from "lucide-react";

import api from "@/services/api";

const Sellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadSellers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/sellers");

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load sellers"
        );
      }

      setSellers(
        response.data.data?.sellers || []
      );
    } catch (error) {
      console.error(
        "ADMIN SELLERS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load sellers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSellers();
  }, []);

  const handleStatusChange = async (
    seller
  ) => {
    const newStatus = !seller.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus
          ? "activate"
          : "deactivate"
      } ${seller.name}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(seller._id);

      const response = await api.patch(
        `/admin/users/${seller._id}/status`,
        {
          isActive: newStatus,
        }
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to update seller"
        );
      }

      setSellers((current) =>
        current.map((item) =>
          item._id === seller._id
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
          "Failed to update seller"
      );
    } finally {
      setActionLoading("");
    }
  };

  const handleDelete = async (seller) => {
    const confirmed = window.confirm(
      `Delete ${seller.name}'s seller account permanently?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(seller._id);

      const response = await api.delete(
        `/admin/users/${seller._id}`
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to delete seller"
        );
      }

      setSellers((current) =>
        current.filter(
          (item) =>
            item._id !== seller._id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete seller"
      );
    } finally {
      setActionLoading("");
    }
  };

  const filteredSellers = sellers.filter(
    (seller) => {
      const searchTerm =
        search.toLowerCase();

      return (
        seller.name
          ?.toLowerCase()
          .includes(searchTerm) ||
        seller.email
          ?.toLowerCase()
          .includes(searchTerm) ||
        seller.phone
          ?.toLowerCase()
          .includes(searchTerm)
      );
    }
  );

  const activeSellers = sellers.filter(
    (seller) => seller.isActive
  ).length;

  const inactiveSellers =
    sellers.length - activeSellers;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Store size={21} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Admin Panel
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Sellers
                  </h1>
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Manage property sellers and their
                marketplace accounts.
              </p>
            </div>

            {/* Summary */}

            <div className="flex gap-3">

              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                <p className="text-xs text-slate-400">
                  Total sellers
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-950">
                  {sellers.length}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">
                <p className="text-xs text-slate-400">
                  Active
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {activeSellers}
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* Error */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Search */}

        <div className="rounded-2xl border border-slate-200 bg-white p-4">

          <div className="relative">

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
              placeholder="Search sellers by name, email or phone..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-slate-400"
            />

          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">

            <span>
              Showing{" "}
              <strong className="text-slate-800">
                {filteredSellers.length}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800">
                {sellers.length}
              </strong>{" "}
              sellers
            </span>

            <span>•</span>

            <span>
              Active:{" "}
              <strong className="text-emerald-600">
                {activeSellers}
              </strong>
            </span>

            <span>•</span>

            <span>
              Inactive:{" "}
              <strong className="text-red-600">
                {inactiveSellers}
              </strong>
            </span>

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

              Loading sellers...

            </div>

          </div>
        ) : filteredSellers.length === 0 ? (

          /* Empty */

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Store
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-950">
              No sellers found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              There are no sellers matching your
              current search.
            </p>

          </div>

        ) : (

          /* Sellers */

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {filteredSellers.map(
              (seller) => {

                const isLoading =
                  actionLoading ===
                  seller._id;

                return (
                  <div
                    key={seller._id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    {/* Seller Header */}

                    <div className="flex items-start justify-between">

                      <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-lg font-bold text-slate-700">
                          {seller.name
                            ?.charAt(0)
                            ?.toUpperCase() ||
                            "S"}
                        </div>

                        <div>
                          <h2 className="font-bold text-slate-950">
                            {seller.name}
                          </h2>

                          <span className="mt-1 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-blue-700">
                            Seller
                          </span>
                        </div>

                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          seller.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >

                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            seller.isActive
                              ? "bg-emerald-500"
                              : "bg-red-500"
                          }`}
                        />

                        {seller.isActive
                          ? "Active"
                          : "Inactive"}

                      </span>

                    </div>

                    {/* Contact */}

                    <div className="mt-6 space-y-3">

                      <div className="flex items-center gap-3 text-sm text-slate-500">

                        <Mail
                          size={16}
                          className="text-slate-400"
                        />

                        <span className="truncate">
                          {seller.email}
                        </span>

                      </div>

                      <div className="flex items-center gap-3 text-sm text-slate-500">

                        <Phone
                          size={16}
                          className="text-slate-400"
                        />

                        <span>
                          {seller.phone ||
                            "Phone not provided"}
                        </span>

                      </div>

                    </div>

                    {/* Seller Info */}

                    <div className="mt-6 grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-slate-50 p-3">

                        <div className="flex items-center gap-2 text-slate-400">
                          <Building2 size={15} />

                          <span className="text-xs">
                            Role
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
                          {seller.role}
                        </p>

                      </div>

                      <div className="rounded-xl bg-slate-50 p-3">

                        <div className="flex items-center gap-2 text-slate-400">
                          <UserCheck size={15} />

                          <span className="text-xs">
                            Account
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {seller.isActive
                            ? "Verified"
                            : "Disabled"}
                        </p>

                      </div>

                    </div>

                    {/* Actions */}

                    <div className="mt-6 flex gap-2 border-t border-slate-100 pt-5">

                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() =>
                          handleStatusChange(
                            seller
                          )
                        }
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          seller.isActive
                            ? "border-red-100 text-red-600 hover:bg-red-50"
                            : "border-emerald-100 text-emerald-600 hover:bg-emerald-50"
                        }`}
                      >

                        {isLoading ? (
                          <Loader2
                            size={16}
                            className="animate-spin"
                          />
                        ) : seller.isActive ? (
                          <UserX size={16} />
                        ) : (
                          <UserCheck
                            size={16}
                          />
                        )}

                        {seller.isActive
                          ? "Deactivate"
                          : "Activate"}

                      </button>

                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() =>
                          handleDelete(seller)
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label="Delete seller"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </div>
                );
              }
            )}

          </div>
        )}

      </main>
    </div>
  );
};

export default Sellers;