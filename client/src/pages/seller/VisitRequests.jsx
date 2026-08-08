import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  Check,
  X,
  Loader2,
  Building2,
} from "lucide-react";

import visitService from "@/services/visitService";

const VisitRequests = () => {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] =
    useState(null);

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await visitService.getSellerRequests();

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load visit requests"
        );
      }

      setVisits(
        response.data?.visits || []
      );
    } catch (error) {
      console.error(
        "SELLER VISIT REQUESTS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load visit requests"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleStatusUpdate = async (
    id,
    status
  ) => {
    try {
      setUpdatingId(id);

      const response =
        await visitService.updateVisitStatus(
          id,
          status
        );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to update visit"
        );
      }

      setVisits((current) =>
        current.map((visit) =>
          visit._id === id
            ? {
                ...visit,
                status,
              }
            : visit
        )
      );
    } catch (error) {
      console.error(
        "UPDATE VISIT STATUS ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to update visit status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "Date unavailable";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  const pendingRequests = visits.filter(
    (visit) => visit.status === "pending"
  );

  const approvedRequests = visits.filter(
    (visit) => visit.status === "approved"
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Seller Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Visit Requests
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage buyers who want to visit your
            properties.
          </p>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* Stats */}

        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">
              Total Requests
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-950">
              {loading ? "—" : visits.length}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <p className="text-sm text-amber-700">
              Pending
            </p>

            <p className="mt-2 text-3xl font-bold text-amber-900">
              {loading
                ? "—"
                : pendingRequests.length}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm text-emerald-700">
              Approved
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-900">
              {loading
                ? "—"
                : approvedRequests.length}
            </p>
          </div>

        </div>

        {/* Error */}

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}

        {loading ? (
          <div className="mt-8 flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 text-slate-500">
              <Loader2
                size={22}
                className="animate-spin"
              />
              Loading visit requests...
            </div>
          </div>
        ) : visits.length === 0 ? (

          /* Empty */

          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <CalendarDays
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-950">
              No visit requests
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              When buyers request visits for your
              properties, they will appear here.
            </p>

          </div>

        ) : (

          /* Requests */

          <div className="mt-8 space-y-5">

            {visits.map((visit) => {

              const property =
                visit.property || {};

              const buyer =
                visit.buyer || visit.user || {};

              const isPending =
                visit.status === "pending";

              const isUpdating =
                updatingId === visit._id;

              return (
                <div
                  key={visit._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >

                  <div className="grid lg:grid-cols-[240px_1fr]">

                    {/* Property image */}

                    <div className="h-52 bg-slate-100 lg:h-full">

                      {property.images?.length >
                      0 ? (
                        <img
                          src={
                            property.images[0]
                          }
                          alt={
                            property.title ||
                            "Property"
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Building2
                            size={40}
                            className="text-slate-300"
                          />
                        </div>
                      )}

                    </div>

                    {/* Details */}

                    <div className="p-6">

                      {/* Top row */}

                      <div className="flex flex-col justify-between gap-4 sm:flex-row">

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Property
                          </p>

                          <h2 className="mt-1 text-xl font-bold text-slate-950">
                            {property.title ||
                              "Property"}
                          </h2>

                          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                            <MapPin
                              size={15}
                            />

                            {property.city ||
                              "Location"}

                            {property.state
                              ? `, ${property.state}`
                              : ""}
                          </p>
                        </div>

                        <span
                          className={`h-fit rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            visit.status ===
                            "approved"
                              ? "bg-emerald-50 text-emerald-700"
                              : visit.status ===
                                "rejected"
                              ? "bg-red-50 text-red-700"
                              : visit.status ===
                                "cancelled"
                              ? "bg-slate-100 text-slate-600"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {visit.status ||
                            "pending"}
                        </span>

                      </div>

                      {/* Buyer */}

                      <div className="mt-6 rounded-xl bg-slate-50 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Buyer
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                            <User
                              size={18}
                              className="text-slate-600"
                            />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {buyer.name ||
                                "Buyer"}
                            </p>

                            {buyer.email && (
                              <p className="mt-0.5 text-xs text-slate-500">
                                {
                                  buyer.email
                                }
                              </p>
                            )}

                            {buyer.phone && (
                              <p className="mt-0.5 text-xs text-slate-500">
                                {
                                  buyer.phone
                                }
                              </p>
                            )}
                          </div>

                        </div>

                      </div>

                      {/* Visit information */}

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">

                        <div className="rounded-xl border border-slate-200 p-4">

                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <CalendarDays
                              size={15}
                            />
                            Date
                          </div>

                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            {formatDate(
                              visit.visitDate
                            )}
                          </p>

                        </div>

                        <div className="rounded-xl border border-slate-200 p-4">

                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <Clock
                              size={15}
                            />
                            Time
                          </div>

                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            {visit.visitTime ||
                              "Time unavailable"}
                          </p>

                        </div>

                      </div>

                      {/* Buyer message */}

                      {visit.message && (
                        <div className="mt-4 rounded-xl border border-slate-200 p-4">

                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Buyer message
                          </p>

                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {visit.message}
                          </p>

                        </div>
                      )}

                      {/* Actions */}

                      {isPending && (
                        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                          <button
                            type="button"
                            disabled={
                              isUpdating
                            }
                            onClick={() =>
                              handleStatusUpdate(
                                visit._id,
                                "rejected"
                              )
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isUpdating ? (
                              <Loader2
                                size={17}
                                className="animate-spin"
                              />
                            ) : (
                              <X size={17} />
                            )}

                            Reject
                          </button>

                          <button
                            type="button"
                            disabled={
                              isUpdating
                            }
                            onClick={() =>
                              handleStatusUpdate(
                                visit._id,
                                "approved"
                              )
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isUpdating ? (
                              <Loader2
                                size={17}
                                className="animate-spin"
                              />
                            ) : (
                              <Check
                                size={17}
                              />
                            )}

                            Approve Visit
                          </button>

                        </div>
                      )}

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </main>
    </div>
  );
};

export default VisitRequests;