import { useEffect, useState } from "react";
import {
  MessageSquare,
  Search,
  Mail,
  Phone,
  Building2,
  UserRound,
  Loader2,
  MapPin,
} from "lucide-react";

import api from "@/services/api";

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("all");

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/admin/enquiries"
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load enquiries"
        );
      }

      setEnquiries(
        response.data.data?.enquiries || []
      );
    } catch (error) {
      console.error(
        "ADMIN ENQUIRIES ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load enquiries"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const getStatusClass = (status) => {
    switch (String(status).toLowerCase()) {
      case "pending":
        return "bg-amber-50 text-amber-700";

      case "responded":
      case "resolved":
      case "replied":
        return "bg-emerald-50 text-emerald-700";

      case "closed":
        return "bg-slate-100 text-slate-600";

      case "cancelled":
        return "bg-red-50 text-red-700";

      default:
        return "bg-blue-50 text-blue-700";
    }
  };

  const filteredEnquiries = enquiries.filter(
    (enquiry) => {
      const searchTerm =
        search.toLowerCase();

      const buyer =
        enquiry.buyer || {};

      const seller =
        enquiry.seller || {};

      const property =
        enquiry.property || {};

      const matchesSearch =
        buyer.name
          ?.toLowerCase()
          .includes(searchTerm) ||
        buyer.email
          ?.toLowerCase()
          .includes(searchTerm) ||
        seller.name
          ?.toLowerCase()
          .includes(searchTerm) ||
        seller.email
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.title
          ?.toLowerCase()
          .includes(searchTerm) ||
        enquiry.subject
          ?.toLowerCase()
          .includes(searchTerm) ||
        enquiry.message
          ?.toLowerCase()
          .includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" ||
        enquiry.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );

  const countByStatus = (status) =>
    enquiries.filter(
      (enquiry) =>
        enquiry.status === status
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
                  <MessageSquare size={21} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Admin Panel
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Enquiries
                  </h1>
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Monitor enquiries between buyers and
                property sellers.
              </p>

            </div>

            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">

              <p className="text-xs text-slate-400">
                Total enquiries
              </p>

              <p className="mt-1 text-2xl font-bold">
                {enquiries.length}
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

        {/* Status cards */}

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
              {countByStatus("pending")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("responded")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "responded"
                ? "border-emerald-300 bg-emerald-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Responded
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {countByStatus("responded")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("resolved")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "resolved"
                ? "border-blue-300 bg-blue-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              Resolved
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {countByStatus("resolved")}
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setStatusFilter("all")
            }
            className={`rounded-2xl border p-4 text-left transition ${
              statusFilter === "all"
                ? "border-slate-300 bg-slate-100"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">
              All
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-950">
              {enquiries.length}
            </p>
          </button>

        </div>

        {/* Search */}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">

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
              placeholder="Search by buyer, seller, property or message..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-slate-400"
            />

          </div>

          <p className="mt-4 text-xs text-slate-400">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredEnquiries.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {enquiries.length}
            </span>{" "}
            enquiries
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

              Loading enquiries...

            </div>

          </div>
        ) : filteredEnquiries.length ===
          0 ? (

          /* Empty */

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <MessageSquare
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-950">
              No enquiries found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              There are no enquiries matching your
              current search or filter.
            </p>

          </div>

        ) : (

          /* Enquiries */

          <div className="mt-6 space-y-5">

            {filteredEnquiries.map(
              (enquiry) => {

                const buyer =
                  enquiry.buyer || {};

                const seller =
                  enquiry.seller || {};

                const property =
                  enquiry.property || {};

                return (
                  <article
                    key={enquiry._id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
                  >

                    {/* Header */}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                      <div className="flex min-w-0 gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                          <MessageSquare
                            size={21}
                            className="text-slate-600"
                          />
                        </div>

                        <div className="min-w-0">

                          <h2 className="text-lg font-bold text-slate-950">
                            {enquiry.subject ||
                              "Property enquiry"}
                          </h2>

                          <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">

                            <Building2
                              size={15}
                            />

                            <span className="truncate">
                              {property.title ||
                                "Property unavailable"}
                            </span>

                          </div>

                        </div>

                      </div>

                      <span
                        className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusClass(
                          enquiry.status
                        )}`}
                      >
                        {enquiry.status ||
                          "New"}
                      </span>

                    </div>

                    {/* Property */}

                    <div className="mt-6 rounded-xl bg-slate-50 p-4">

                      <div className="flex items-center gap-2 text-slate-400">

                        <MapPin size={15} />

                        <span className="text-xs font-medium">
                          Property
                        </span>

                      </div>

                      <p className="mt-1 font-semibold text-slate-900">
                        {property.title ||
                          "Property unavailable"}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {property.city || ""}
                        {property.state
                          ? `, ${property.state}`
                          : ""}
                      </p>

                    </div>

                    {/* Buyer / Seller */}

                    <div className="mt-5 grid gap-4 md:grid-cols-2">

                      {/* Buyer */}

                      <div className="rounded-xl border border-slate-200 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Buyer
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">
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

                            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">

                              <Mail size={13} />

                              <span className="truncate">
                                {buyer.email ||
                                  "Email unavailable"}
                              </span>

                            </div>

                            {buyer.phone && (
                              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">

                                <Phone
                                  size={13}
                                />

                                <span>
                                  {
                                    buyer.phone
                                  }
                                </span>

                              </div>
                            )}

                          </div>

                        </div>

                      </div>

                      {/* Seller */}

                      <div className="rounded-xl border border-slate-200 p-4">

                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Seller
                        </p>

                        <div className="mt-3 flex items-center gap-3">

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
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

                            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">

                              <Mail size={13} />

                              <span className="truncate">
                                {seller.email ||
                                  "Email unavailable"}
                              </span>

                            </div>

                            {seller.phone && (
                              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">

                                <Phone
                                  size={13}
                                />

                                <span>
                                  {
                                    seller.phone
                                  }
                                </span>

                              </div>
                            )}

                          </div>

                        </div>

                      </div>

                    </div>

                    {/* Message */}

                    <div className="mt-5 border-t border-slate-100 pt-5">

                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Message
                      </p>

                      <p className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                        {enquiry.message ||
                          "No message provided."}
                      </p>

                    </div>

                    {/* Date */}

                    <div className="mt-4 text-xs text-slate-400">

                      Submitted{" "}
                      {enquiry.createdAt
                        ? new Date(
                            enquiry.createdAt
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "recently"}

                    </div>

                  </article>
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