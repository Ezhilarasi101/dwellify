import { useEffect, useState } from "react";
import {
  CalendarDays,
  Search,
  MapPin,
  Clock,
  UserRound,
  Building2,
  Loader2,
} from "lucide-react";

import api from "@/services/api";

const Visits = () => {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("all");

  const loadVisits = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/admin/visits"
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load visits"
        );
      }

      setVisits(
        response.data.data?.visits || []
      );
    } catch (error) {
      console.error(
        "ADMIN VISITS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load visits"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisits();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  const formatTime = (time) => {
    if (!time) return "Time not available";

    return time;
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-700";

      case "approved":
        return "bg-emerald-50 text-emerald-700";

      case "completed":
        return "bg-blue-50 text-blue-700";

      case "cancelled":
      case "rejected":
        return "bg-red-50 text-red-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const filteredVisits = visits.filter(
    (visit) => {
      const searchTerm =
        search.toLowerCase();

      const propertyTitle =
        visit.property?.title || "";

      const buyerName =
        visit.buyer?.name || "";

      const buyerEmail =
        visit.buyer?.email || "";

      const sellerName =
        visit.seller?.name || "";

      const sellerEmail =
        visit.seller?.email || "";

      const matchesSearch =
        propertyTitle
          .toLowerCase()
          .includes(searchTerm) ||
        buyerName
          .toLowerCase()
          .includes(searchTerm) ||
        buyerEmail
          .toLowerCase()
          .includes(searchTerm) ||
        sellerName
          .toLowerCase()
          .includes(searchTerm) ||
        sellerEmail
          .toLowerCase()
          .includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" ||
        visit.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );

  const statusCount = (status) =>
    visits.filter(
      (visit) => visit.status === status
    ).length;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <CalendarDays size={21} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Admin Panel
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Visits
                  </h1>
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Monitor property visit requests between
                buyers and sellers.
              </p>

            </div>

            {/* Total */}

            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">

              <p className="text-xs text-slate-400">
                Total visits
              </p>

              <p className="mt-1 text-2xl font-bold">
                {visits.length}
              </p>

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

        {/* Status summary */}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          <button
            type="button"
            onClick={() =>
              setStatusFilter("pending")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "pending"
                ? "border-amber-300 bg-amber-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Pending
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {statusCount("pending")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("approved")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "approved"
                ? "border-emerald-300 bg-emerald-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Approved
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {statusCount("approved")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("completed")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "completed"
                ? "border-blue-300 bg-blue-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Completed
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {statusCount("completed")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("cancelled")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "cancelled"
                ? "border-red-300 bg-red-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Cancelled
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {statusCount("cancelled")}
            </p>
          </button>

        </div>

        {/* Search */}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">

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
                placeholder="Search property, buyer or seller..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-slate-400"
              />

            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-slate-400"
            >
              <option value="all">
                All statuses
              </option>

              <option value="pending">
                Pending
              </option>

              <option value="approved">
                Approved
              </option>

              <option value="completed">
                Completed
              </option>

              <option value="cancelled">
                Cancelled
              </option>

              <option value="rejected">
                Rejected
              </option>
            </select>

          </div>

          <p className="mt-4 text-xs text-slate-400">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredVisits.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {visits.length}
            </span>{" "}
            visits
          </p>

        </div>

        {/* Loading */}

        {loading ? (
          <div className="flex min-h-80 items-center justify-center">

            <div className="flex items-center gap-2 text-sm text-slate-500">

              <Loader2
                size={20}
                className="animate-spin"
              />

              Loading visits...

            </div>

          </div>
        ) : filteredVisits.length === 0 ? (

          /* Empty */

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <CalendarDays
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-950">
              No visits found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              There are no visits matching the
              selected filters.
            </p>

          </div>

        ) : (

          /* Visits */

          <div className="mt-6 space-y-4">

            {filteredVisits.map(
              (visit) => {

                const property =
                  visit.property || {};

                const buyer =
                  visit.buyer || {};

                const seller =
                  visit.seller || {};

                return (
                  <div
                    key={visit._id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
                  >

                    {/* Top row */}

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">

                      <div className="flex min-w-0 gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                          <CalendarDays
                            size={21}
                            className="text-slate-600"
                          />
                        </div>

                        <div className="min-w-0">

                          <h2 className="truncate text-lg font-bold text-slate-950">
                            {property.title ||
                              "Property visit"}
                          </h2>

                          <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">

                            <MapPin size={15} />

                            <span>
                              {property.city ||
                                "Location unavailable"}
                              {property.state
                                ? `, ${property.state}`
                                : ""}
                            </span>

                          </div>

                        </div>

                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusClass(
                          visit.status
                        )}`}
                      >
                        {visit.status ||
                          "Unknown"}
                      </span>

                    </div>

                    {/* Visit details */}

                    <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">

                      <div className="rounded-xl bg-slate-50 p-4">

                        <div className="flex items-center gap-2 text-slate-400">

                          <CalendarDays
                            size={15}
                          />

                          <span className="text-xs font-medium">
                            Date
                          </span>

                        </div>

                        <p className="mt-2 text-sm font-semibold text-slate-800">
                          {formatDate(
                            visit.date ||
                              visit.visitDate
                          )}
                        </p>

                      </div>

                      <div className="rounded-xl bg-slate-50 p-4">

                        <div className="flex items-center gap-2 text-slate-400">

                          <Clock size={15} />

                          <span className="text-xs font-medium">
                            Time
                          </span>

                        </div>

                        <p className="mt-2 text-sm font-semibold text-slate-800">
                          {formatTime(
                            visit.time ||
                              visit.visitTime
                          )}
                        </p>

                      </div>

                      <div className="rounded-xl bg-slate-50 p-4">

                        <div className="flex items-center gap-2 text-slate-400">

                          <Building2
                            size={15}
                          />

                          <span className="text-xs font-medium">
                            Property
                          </span>

                        </div>

                        <p className="mt-2 text-sm font-semibold text-slate-800">
                          {property.propertyType ||
                            "Property"}
                        </p>

                      </div>

                      <div className="rounded-xl bg-slate-50 p-4">

                        <div className="flex items-center gap-2 text-slate-400">

                          <UserRound
                            size={15}
                          />

                          <span className="text-xs font-medium">
                            Listing
                          </span>

                        </div>

                        <p className="mt-2 text-sm font-semibold text-slate-800">
                          {property.price
                            ? `₹${property.price.toLocaleString(
                                "en-IN"
                              )}`
                            : "—"}
                        </p>

                      </div>

                    </div>

                    {/* Buyer / Seller */}

                    <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 md:grid-cols-2">

                      {/* Buyer */}

                      <div className="rounded-xl border border-slate-200 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Buyer
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">
                            {buyer.name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "B"}
                          </div>

                          <div className="min-w-0">

                            <p className="font-semibold text-slate-900">
                              {buyer.name ||
                                "Unknown buyer"}
                            </p>

                            <p className="truncate text-xs text-slate-500">
                              {buyer.email ||
                                "Email unavailable"}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* Seller */}

                      <div className="rounded-xl border border-slate-200 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Seller
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
                            {seller.name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "S"}
                          </div>

                          <div className="min-w-0">

                            <p className="font-semibold text-slate-900">
                              {seller.name ||
                                "Unknown seller"}
                            </p>

                            <p className="truncate text-xs text-slate-500">
                              {seller.email ||
                                "Email unavailable"}
                            </p>

                          </div>

                        </div>

                      </div>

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

export default Visits;