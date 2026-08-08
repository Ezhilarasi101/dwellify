import { useEffect, useState } from "react";
import {
  Building2,
  Search,
  Trash2,
  Loader2,
  MapPin,
  Eye,
  UserRound,
  BedDouble,
  Bath,
  Square,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "@/services/api";

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("all");

  const loadProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/admin/properties"
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load properties"
        );
      }

      setProperties(
        response.data.data?.properties || []
      );
    } catch (error) {
      console.error(
        "ADMIN PROPERTIES ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load properties"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleDelete = async (property) => {
    const confirmed = window.confirm(
      `Delete "${property.title}" permanently?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(property._id);

      const response = await api.delete(
        `/admin/properties/${property._id}`
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to delete property"
        );
      }

      setProperties((current) =>
        current.filter(
          (item) =>
            item._id !== property._id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete property"
      );
    } finally {
      setActionLoading("");
    }
  };

  const filteredProperties =
    properties.filter((property) => {
      const searchTerm =
        search.toLowerCase();

      const matchesSearch =
        property.title
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.city
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.state
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.propertyType
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.owner?.name
          ?.toLowerCase()
          .includes(searchTerm) ||
        property.owner?.email
          ?.toLowerCase()
          .includes(searchTerm);

      const matchesStatus =
        statusFilter === "all" ||
        property.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  const getStatusClass = (status) => {
    switch (status) {
      case "published":
        return "bg-emerald-50 text-emerald-700";

      case "draft":
        return "bg-slate-100 text-slate-600";

      case "sold":
        return "bg-blue-50 text-blue-700";

      case "rented":
        return "bg-purple-50 text-purple-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const formatPrice = (price) => {
    if (
      typeof price !== "number"
    ) {
      return "₹0";
    }

    return `₹${price.toLocaleString(
      "en-IN"
    )}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Building2 size={21} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Admin Panel
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Properties
                  </h1>
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Review and manage all property
                listings on Dwellify.
              </p>

            </div>

            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">

              <p className="text-xs text-slate-400">
                Total properties
              </p>

              <p className="mt-1 text-2xl font-bold">
                {properties.length}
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

        {/* Filters */}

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
                placeholder="Search by title, city, type or seller..."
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

              <option value="published">
                Published
              </option>

              <option value="draft">
                Draft
              </option>

              <option value="sold">
                Sold
              </option>

              <option value="rented">
                Rented
              </option>
            </select>

          </div>

          <p className="mt-4 text-xs text-slate-400">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredProperties.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {properties.length}
            </span>{" "}
            properties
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

              Loading properties...

            </div>

          </div>
        ) : filteredProperties.length ===
          0 ? (

          /* Empty */

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Building2
                size={26}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-950">
              No properties found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              No property matches your current
              search or status filter.
            </p>

          </div>

        ) : (

          /* Property cards */

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {filteredProperties.map(
              (property) => {

                const isLoading =
                  actionLoading ===
                  property._id;

                const image =
                  property.images?.[0];

                return (
                  <article
                    key={property._id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    {/* Image */}

                    <div className="relative h-52 bg-slate-100">

                      {image ? (
                        <img
                          src={image}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Building2
                            size={42}
                            className="text-slate-300"
                          />
                        </div>
                      )}

                      <span
                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize shadow-sm ${getStatusClass(
                          property.status
                        )}`}
                      >
                        {property.status}
                      </span>

                    </div>

                    {/* Content */}

                    <div className="p-5">

                      <div className="flex items-start justify-between gap-3">

                        <div className="min-w-0">

                          <h2 className="truncate text-lg font-bold text-slate-950">
                            {property.title}
                          </h2>

                          <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">

                            <MapPin
                              size={15}
                            />

                            <span className="truncate">
                              {property.city},{" "}
                              {property.state}
                            </span>

                          </div>

                        </div>

                        <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-600">
                          {property.listingType}
                        </span>

                      </div>

                      {/* Price */}

                      <p className="mt-4 text-xl font-bold text-slate-950">
                        {formatPrice(
                          property.price
                        )}
                      </p>

                      {/* Features */}

                      <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">

                        <span className="flex items-center gap-1.5">
                          <BedDouble
                            size={14}
                          />
                          {property.bedrooms ??
                            0}{" "}
                          Beds
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Bath size={14} />
                          {property.bathrooms ??
                            0}{" "}
                          Baths
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Square
                            size={14}
                          />
                          {property.area ??
                            0}{" "}
                          sq.ft
                        </span>

                      </div>

                      {/* Owner */}

                      <div className="mt-4 rounded-xl bg-slate-50 p-3">

                        <div className="flex items-center gap-2">

                          <UserRound
                            size={15}
                            className="text-slate-400"
                          />

                          <div className="min-w-0">

                            <p className="text-xs font-medium text-slate-400">
                              Listed by
                            </p>

                            <p className="truncate text-sm font-semibold text-slate-800">
                              {property.owner
                                ?.name ||
                                "Unknown seller"}
                            </p>

                          </div>

                        </div>

                        {property.owner
                          ?.email && (
                          <p className="mt-1 truncate pl-6 text-xs text-slate-500">
                            {
                              property.owner
                                .email
                            }
                          </p>
                        )}

                      </div>

                      {/* Actions */}

                      <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">

                        <Link
                          to={`/properties/${property._id}`}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          <Eye size={16} />
                          View
                        </Link>

                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={() =>
                            handleDelete(
                              property
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label="Delete property"
                        >
                          {isLoading ? (
                            <Loader2
                              size={16}
                              className="animate-spin"
                            />
                          ) : (
                            <Trash2
                              size={16}
                            />
                          )}
                        </button>

                      </div>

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

export default Properties;