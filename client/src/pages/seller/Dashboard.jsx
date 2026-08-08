import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Eye,
  Home,
  Loader2,
  Plus,
  ArrowRight,
  TrendingUp,
  Users,
  CalendarDays,
} from "lucide-react";

import propertyService from "@/services/propertyService";
import useAuth from "@/hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

      setProperties(response.data.properties || []);
    } catch (error) {
      console.error("Seller dashboard error:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const totalProperties = properties.length;

  const publishedProperties = properties.filter(
    (property) => property.status === "published"
  ).length;

  const totalViews = properties.reduce(
    (total, property) =>
      total + (property.views || 0),
    0
  );

  const totalValue = properties.reduce(
    (total, property) =>
      total + (property.price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Seller Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
              Welcome back
              {user?.name ? `, ${user.name}` : ""}!
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your properties and keep track of your
              listings.
            </p>
          </div>

          <Link
            to="/seller/properties/add"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >
            <Plus size={18} />
            Add Property
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Total Properties
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-950">
                  {loading ? "—" : totalProperties}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                <Building2
                  size={21}
                  className="text-slate-700"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Published
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-950">
                  {loading ? "—" : publishedProperties}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                <Home
                  size={21}
                  className="text-emerald-600"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Property Views
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-950">
                  {loading ? "—" : totalViews}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Eye
                  size={21}
                  className="text-blue-600"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Listed Value
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-950">
                  {loading
                    ? "—"
                    : `₹${totalValue.toLocaleString(
                        "en-IN"
                      )}`}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50">
                <TrendingUp
                  size={21}
                  className="text-purple-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Recent properties */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  My Properties
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your latest property listings
                </p>
              </div>

              <Link
                to="/seller/properties"
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:underline"
              >
                View all
                <ArrowRight size={15} />
              </Link>
            </div>

            {loading ? (
              <div className="flex min-h-[250px] items-center justify-center">
                <Loader2
                  size={28}
                  className="animate-spin text-slate-400"
                />
              </div>
            ) : properties.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                  <Building2
                    size={24}
                    className="text-slate-400"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  No properties yet
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  You haven't listed any properties yet.
                  Add your first property to get started.
                </p>

                <Link
                  to="/seller/properties/add"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <Plus size={17} />
                  Add Property
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {properties.slice(0, 5).map((property) => (
                  <div
                    key={property._id}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    {/* Image */}
                    <div className="h-24 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-32">
                      {property.images?.length > 0 ? (
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Building2
                            size={28}
                            className="text-slate-300"
                          />
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-slate-900">
                        {property.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {property.city}, {property.state}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                        <span>
                          {property.bedrooms} Beds
                        </span>

                        <span>
                          {property.bathrooms} Baths
                        </span>

                        <span>
                          {property.area} sq.ft
                        </span>
                      </div>
                    </div>

                    {/* Price + status */}
                    <div className="sm:text-right">
                      <p className="font-bold text-slate-950">
                        ₹
                        {property.price?.toLocaleString(
                          "en-IN"
                        )}
                      </p>

                      <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium capitalize text-emerald-700">
                        {property.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Quick actions */}
          <aside className="space-y-6">

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">
                Quick Actions
              </h2>

              <div className="mt-5 space-y-3">
                <Link
                  to="/seller/properties/add"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Plus size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Add Property
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      Create a new listing
                    </p>
                  </div>
                </Link>

                <Link
                  to="/seller/properties"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    <Building2
                      size={18}
                      className="text-slate-700"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      My Properties
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      Manage your listings
                    </p>
                  </div>
                </Link>

                <Link
                  to="/seller/enquiries"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    <Users
                      size={18}
                      className="text-slate-700"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Enquiries
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      View buyer enquiries
                    </p>
                  </div>
                </Link>
                <Link
  to="/seller/visits"
  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
>
  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
    <CalendarDays
      size={18}
      className="text-amber-600"
    />
  </div>

  <div>
    <p className="text-sm font-semibold text-slate-900">
      Visit Requests
    </p>

    <p className="mt-0.5 text-xs text-slate-500">
      Manage buyer visit requests
    </p>
  </div>
</Link>
              </div>
            </div>

            {/* Seller tip */}
            <div className="rounded-2xl bg-slate-950 p-6 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <TrendingUp size={19} />
              </div>

              <h3 className="mt-5 font-semibold">
                Grow your listing
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Add high-quality photos and detailed property
                information to make your listing more attractive
                to buyers.
              </p>

              <Link
                to="/seller/properties/add"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
              >
                Add a property
                <ArrowRight size={15} />
              </Link>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;