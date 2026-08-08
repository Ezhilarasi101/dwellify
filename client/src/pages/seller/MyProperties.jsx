import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Edit,
  Eye,
  Loader2,
  Plus,
  Trash2,
  RefreshCw,
} from "lucide-react";

import propertyService from "@/services/propertyService";

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  /*
   * ==========================================
   * LOAD SELLER PROPERTIES
   * ==========================================
   */

  const loadProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await propertyService.getMyProperties();

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to load your properties"
        );
      }

      setProperties(
        response.data?.properties || []
      );
    } catch (error) {
      console.error(
        "MY PROPERTIES ERROR:",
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

  /*
   * ==========================================
   * DELETE PROPERTY
   * ==========================================
   */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?\n\nThis action cannot be undone."
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");

      const response =
        await propertyService.deleteProperty(id);

      if (!response.success) {
        throw new Error(
          response.message ||
            "Failed to delete property"
        );
      }

      setProperties((current) =>
        current.filter(
          (property) => property._id !== id
        )
      );
    } catch (error) {
      console.error(
        "DELETE PROPERTY ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete property"
      );
    } finally {
      setDeletingId(null);
    }
  };

  /*
   * ==========================================
   * LOADING
   * ==========================================
   */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-5">
          <div className="text-center">
            <Loader2
              size={32}
              className="mx-auto animate-spin text-slate-400"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading your properties...
            </p>
          </div>
        </div>
      </div>
    );
  }

  /*
   * ==========================================
   * PAGE
   * ==========================================
   */

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">

        {/* ======================================
            HEADER
        ======================================= */}

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm font-medium text-slate-500">
              Seller Portal
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
              My Properties
            </h1>

            <p className="mt-2 text-slate-500">
              Manage the properties you have listed on
              Dwellify.
            </p>
          </div>

          <div className="flex gap-2">

            <button
              type="button"
              onClick={loadProperties}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <Link
              to="/seller/properties/add"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Plus size={18} />
              Add Property
            </Link>

          </div>

        </div>

        {/* ======================================
            ERROR
        ======================================= */}

        {error && (
          <div className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

            <p>{error}</p>

            <button
              type="button"
              onClick={() => setError("")}
              className="font-semibold text-red-500 hover:text-red-700"
            >
              ×
            </button>

          </div>
        )}

        {/* ======================================
            PROPERTY COUNT
        ======================================= */}

        {properties.length > 0 && (
          <div className="mt-8 flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Your listings
              </p>

              <p className="mt-1 text-lg font-semibold text-slate-900">
                {properties.length}{" "}
                {properties.length === 1
                  ? "property"
                  : "properties"}
              </p>
            </div>

          </div>
        )}

        {/* ======================================
            EMPTY STATE
        ======================================= */}

        {properties.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Building2
                size={28}
                className="text-slate-400"
              />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-slate-900">
              No properties yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You haven't listed any properties yet.
              Add your first property to start receiving
              enquiries from buyers.
            </p>

            <Link
              to="/seller/properties/add"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Plus size={17} />
              Add your first property
            </Link>

          </div>
        ) : (

          /* ======================================
             PROPERTY GRID
          ======================================= */

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {properties.map((property) => {

              const isDeleting =
                deletingId === property._id;

              return (
                <div
                  key={property._id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >

                  {/* IMAGE */}

                  <div className="relative h-52 bg-slate-100">

                    {property.images?.length > 0 ? (
                      <img
                        src={property.images[0]}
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

                    {/* STATUS */}

                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize shadow-sm ${
                        property.status ===
                        "published"
                          ? "bg-emerald-50 text-emerald-700"
                          : property.status ===
                              "sold"
                            ? "bg-blue-50 text-blue-700"
                            : property.status ===
                                "rented"
                              ? "bg-purple-50 text-purple-700"
                              : "bg-white text-slate-700"
                      }`}
                    >
                      {property.status}
                    </span>

                    {/* LISTING TYPE */}

                    <span className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold capitalize text-white backdrop-blur">
                      {property.listingType ===
                      "sale"
                        ? "For Sale"
                        : "For Rent"}
                    </span>

                  </div>

                  {/* CONTENT */}

                  <div className="p-5">

                    <h2 className="truncate font-semibold text-slate-900">
                      {property.title}
                    </h2>

                    <p className="mt-1 truncate text-sm text-slate-500">
                      {property.city}
                      {property.state
                        ? `, ${property.state}`
                        : ""}
                    </p>

                    {/* PRICE */}

                    <p className="mt-4 text-xl font-bold text-slate-950">
                      ₹
                      {Number(
                        property.price || 0
                      ).toLocaleString(
                        "en-IN"
                      )}

                      {property.listingType ===
                        "rent" && (
                        <span className="ml-1 text-xs font-medium text-slate-400">
                          / month
                        </span>
                      )}
                    </p>

                    {/* FEATURES */}

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">

                      {property.bedrooms !==
                        undefined && (
                        <span>
                          {property.bedrooms} Beds
                        </span>
                      )}

                      {property.bathrooms !==
                        undefined && (
                        <span>
                          {property.bathrooms} Baths
                        </span>
                      )}

                      <span>
                        {property.area} sq.ft
                      </span>

                    </div>

                    {/* ACTIONS */}

<div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">

  {/* VIEW */}

  <Link
    to={`/properties/${property._id}`}
    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
  >
    <Eye size={16} />
    View
  </Link>

  {/* EDIT */}

  <Link
    to={`/seller/properties/edit/${property._id}`}
    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
    title="Edit property"
  >
    <Edit size={16} />
  </Link>

  {/* DELETE */}

  <button
    type="button"
    disabled={isDeleting}
    onClick={() =>
      handleDelete(property._id)
    }
    className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
    title="Delete property"
  >
    {isDeleting ? (
      <Loader2
        size={16}
        className="animate-spin"
      />
    ) : (
      <Trash2 size={16} />
    )}
  </button>

</div>

                    
                         

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default MyProperties;