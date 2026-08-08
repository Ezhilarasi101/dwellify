import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Loader2,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";

import visitService from "@/services/visitService";

const MyVisits = () => {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] =
    useState(null);

  const loadVisits = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await visitService.getMyVisits();

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load visits"
        );
      }

      setVisits(
        response.data?.visits || []
      );
    } catch (error) {
      console.error(
        "MY VISITS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load your visits"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisits();
  }, []);

  const handleCancel = async (visitId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this visit?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingId(visitId);

      const response =
        await visitService.cancelVisit(
          visitId
        );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to cancel visit"
        );
      }

      setVisits((current) =>
        current.map((visit) =>
          visit._id === visitId
            ? {
                ...visit,
                status: "cancelled",
              }
            : visit
        )
      );
    } catch (error) {
      console.error(
        "CANCEL VISIT ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to cancel visit"
      );
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "Date not available";
    }

    return new Date(
      date
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "approved":
        return "bg-emerald-50 text-emerald-700";

      case "rejected":
        return "bg-red-50 text-red-700";

      case "cancelled":
        return "bg-slate-100 text-slate-600";

      case "completed":
        return "bg-blue-50 text-blue-700";

      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  const getStatusLabel = (status) => {
    if (!status) {
      return "Pending";
    }

    return (
      status.charAt(0).toUpperCase() +
      status.slice(1)
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Buyer Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            My Visits
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Track your scheduled property visits.
          </p>
        </div>
      </section>

      {/* Content */}

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* Loading */}

        {loading && (
          <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="text-center">
              <Loader2
                size={30}
                className="mx-auto animate-spin text-slate-400"
              />

              <p className="mt-4 text-sm text-slate-500">
                Loading your visits...
              </p>
            </div>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
            <h2 className="text-lg font-semibold text-red-900">
              Unable to load visits
            </h2>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={loadVisits}
              className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}

        {!loading &&
          !error &&
          visits.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <CalendarDays
                  size={26}
                  className="text-slate-400"
                />
              </div>

              <h2 className="mt-6 text-xl font-bold text-slate-950">
                No scheduled visits
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Property visits that you schedule
                will appear here.
              </p>

              <Link
                to="/properties"
                className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Explore Properties
              </Link>
            </div>
          )}

        {/* Visits */}

        {!loading &&
          !error &&
          visits.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {visits.map((visit) => {
                const property =
                  visit.property || {};

                const isPending =
                  visit.status ===
                  "pending";

                const canCancel =
                  isPending ||
                  visit.status ===
                    "approved";

                return (
                  <div
                    key={visit._id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    {/* Property Image */}

                    <div className="relative h-52 bg-slate-100">
                      {property.images?.length >
                      0 ? (
                        <img
                          src={
                            property
                              .images[0]
                          }
                          alt={
                            property.title ||
                            "Property"
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <CalendarDays
                            size={40}
                            className="text-slate-300"
                          />
                        </div>
                      )}

                      <span
                        className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusClasses(
                          visit.status
                        )}`}
                      >
                        {getStatusLabel(
                          visit.status
                        )}
                      </span>
                    </div>

                    {/* Content */}

                    <div className="p-6">

                      <h2 className="text-xl font-bold text-slate-950">
                        {property.title ||
                          "Property Visit"}
                      </h2>

                      {/* Location */}

                      <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                        <MapPin
                          size={16}
                        />

                        <span>
                          {property.city ||
                            property.state
                            ? [
                                property.city,
                                property.state,
                              ]
                                .filter(
                                  Boolean
                                )
                                .join(
                                  ", "
                                )
                            : property.address ||
                              "Location unavailable"}
                        </span>
                      </div>

                      {/* Date */}

                      <div className="mt-5 grid gap-3 sm:grid-cols-2">

                        <div className="rounded-xl bg-slate-50 p-4">
                          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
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

                        <div className="rounded-xl bg-slate-50 p-4">
                          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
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

                      {/* Seller */}

                      {visit.seller && (
                        <div className="mt-5 border-t border-slate-100 pt-5">
                          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Seller
                          </p>

                          <p className="mt-1 text-sm font-semibold text-slate-900">
                            {
                              visit.seller
                                .name
                            }
                          </p>

                          {visit.seller
                            .phone && (
                            <p className="mt-1 text-sm text-slate-500">
                              {
                                visit
                                  .seller
                                  .phone
                              }
                            </p>
                          )}
                        </div>
                      )}

                      {/* Message */}

                      {visit.message && (
                        <div className="mt-5 rounded-xl bg-slate-50 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Your message
                          </p>

                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {
                              visit.message
                            }
                          </p>
                        </div>
                      )}

                      {/* Actions */}

                      <div className="mt-6 flex flex-col gap-2 sm:flex-row">

                        <Link
                          to={`/properties/${property._id}`}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                          <ExternalLink
                            size={16}
                          />

                          View Property
                        </Link>

                        {canCancel && (
                          <button
                            type="button"
                            onClick={() =>
                              handleCancel(
                                visit._id
                              )
                            }
                            disabled={
                              cancellingId ===
                              visit._id
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {cancellingId ===
                            visit._id ? (
                              <Loader2
                                size={16}
                                className="animate-spin"
                              />
                            ) : (
                              <XCircle
                                size={16}
                              />
                            )}

                            Cancel
                          </button>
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

export default MyVisits;