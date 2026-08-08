import { useEffect, useState } from "react";
import {
  Building2,
  Check,
  Clock,
  Mail,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  User,
  X,
} from "lucide-react";

import enquiryService from "@/services/enquiryService";

const Enquiries = () => {
  const [enquiries, setEnquiries] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [updatingId, setUpdatingId] =
    useState(null);

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await enquiryService.getSellerEnquiries();

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load enquiries"
        );
      }

      setEnquiries(
        response.data?.enquiries || []
      );
    } catch (error) {
      console.error(
        "SELLER ENQUIRIES ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load enquiries"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleStatus = async (
    id,
    status
  ) => {
    try {
      setUpdatingId(id);

      const response =
        await enquiryService.updateEnquiryStatus(
          id,
          status
        );

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to update enquiry"
        );
      }

      setEnquiries((current) =>
        current.map((enquiry) =>
          enquiry._id === id
            ? {
                ...enquiry,
                status,
              }
            : enquiry
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to update enquiry"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "Recently";
    }

    return new Date(
      date
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const newCount =
    enquiries.filter(
      (item) =>
        item.status === "new"
    ).length;

  const repliedCount =
    enquiries.filter(
      (item) =>
        item.status === "replied"
    ).length;

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Seller Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Buyer Enquiries
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and manage enquiries from buyers.
          </p>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* Stats */}

        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">
              Total Enquiries
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-950">
              {loading
                ? "—"
                : enquiries.length}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-sm text-blue-700">
              New
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-900">
              {loading
                ? "—"
                : newCount}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm text-emerald-700">
              Replied
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-900">
              {loading
                ? "—"
                : repliedCount}
            </p>
          </div>

        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (

          <div className="mt-8 flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 text-slate-500">
              <Loader2
                size={22}
                className="animate-spin"
              />
              Loading enquiries...
            </div>
          </div>

        ) : enquiries.length === 0 ? (

          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <MessageSquare
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-950">
              No enquiries yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Buyer enquiries about your properties will appear here.
            </p>

          </div>

        ) : (

          <div className="mt-8 space-y-5">

            {enquiries.map(
              (enquiry) => {
                const property =
                  enquiry.property || {};

                const buyer =
                  enquiry.buyer || {};

                const isUpdating =
                  updatingId ===
                  enquiry._id;

                return (
                  <div
                    key={
                      enquiry._id
                    }
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >

                    <div className="grid lg:grid-cols-[220px_1fr]">

                      {/* Property */}

                      <div className="h-48 bg-slate-100 lg:h-full">

                        {property.images
                          ?.length > 0 ? (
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
                            <Building2
                              size={40}
                              className="text-slate-300"
                            />
                          </div>
                        )}

                      </div>

                      <div className="p-6">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row">

                          <div>
                            <h2 className="text-xl font-bold text-slate-950">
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
                              enquiry.status ===
                              "replied"
                                ? "bg-emerald-50 text-emerald-700"
                                : enquiry.status ===
                                  "closed"
                                ? "bg-slate-100 text-slate-600"
                                : enquiry.status ===
                                  "read"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {enquiry.status}
                          </span>

                        </div>

                        {/* Buyer */}

                        <div className="mt-6 rounded-xl bg-slate-50 p-4">

                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Buyer
                          </p>

                          <div className="mt-3 flex flex-wrap gap-4">

                            <div className="flex items-center gap-2">
                              <User
                                size={16}
                                className="text-slate-500"
                              />

                              <span className="text-sm font-semibold text-slate-900">
                                {buyer.name ||
                                  "Buyer"}
                              </span>
                            </div>

                            {buyer.email && (
                              <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Mail
                                  size={15}
                                />
                                {
                                  buyer.email
                                }
                              </div>
                            )}

                            {(buyer.phone ||
                              enquiry.phone) && (
                              <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Phone
                                  size={15}
                                />
                                {buyer.phone ||
                                  enquiry.phone}
                              </div>
                            )}

                          </div>

                        </div>

                        {/* Message */}

                        <div className="mt-5">

                          <div className="flex items-center gap-2">
                            <MessageSquare
                              size={16}
                              className="text-slate-500"
                            />

                            <p className="text-sm font-semibold text-slate-800">
                              {enquiry.subject ||
                                "Property Enquiry"}
                            </p>
                          </div>

                          <p className="mt-3 rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-600">
                            {
                              enquiry.message
                            }
                          </p>

                        </div>

                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                          <Clock
                            size={14}
                          />
                          {formatDate(
                            enquiry.createdAt
                          )}
                        </div>

                        {/* Actions */}

                        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">

                          {enquiry.status ===
                            "new" && (
                            <button
                              type="button"
                              disabled={
                                isUpdating
                              }
                              onClick={() =>
                                handleStatus(
                                  enquiry._id,
                                  "read"
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                            >
                              {isUpdating ? (
                                <Loader2
                                  size={
                                    16
                                  }
                                  className="animate-spin"
                                />
                              ) : (
                                <Check
                                  size={
                                    16
                                  }
                                />
                              )}
                              Mark as Read
                            </button>
                          )}

                          {enquiry.status !==
                            "replied" &&
                            enquiry.status !==
                              "closed" && (
                              <button
                                type="button"
                                disabled={
                                  isUpdating
                                }
                                onClick={() =>
                                  handleStatus(
                                    enquiry._id,
                                    "replied"
                                  )
                                }
                                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                              >
                                {isUpdating ? (
                                  <Loader2
                                    size={
                                      16
                                    }
                                    className="animate-spin"
                                  />
                                ) : (
                                  <Check
                                    size={
                                      16
                                    }
                                  />
                                )}
                                Mark as Replied
                              </button>
                            )}

                          {enquiry.status !==
                            "closed" && (
                            <button
                              type="button"
                              disabled={
                                isUpdating
                              }
                              onClick={() =>
                                handleStatus(
                                  enquiry._id,
                                  "closed"
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                              {isUpdating ? (
                                <Loader2
                                  size={
                                    16
                                  }
                                  className="animate-spin"
                                />
                              ) : (
                                <X
                                  size={
                                    16
                                  }
                                />
                              )}
                              Close
                            </button>
                          )}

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

export default Enquiries;