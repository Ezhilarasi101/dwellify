import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  Building2,
  MessageSquare,
  CalendarDays,
  TrendingUp,
  Loader2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import api from "@/services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/admin/dashboard"
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
            "Failed to load admin dashboard"
        );
      }

      setStats(
        response.data.data?.stats || {}
      );
    } catch (error) {
      console.error(
        "ADMIN DASHBOARD ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load admin dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const statCards = [
    {
      label: "Total Users",
      value: stats?.totalUsers ?? 0,
      icon: Users,
      description: "All registered users",
      href: "/admin/users",
      iconClass: "bg-slate-100 text-slate-700",
    },
    {
      label: "Sellers",
      value: stats?.totalSellers ?? 0,
      icon: UserCheck,
      description: "Registered property sellers",
      href: "/admin/sellers",
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      label: "Properties",
      value: stats?.totalProperties ?? 0,
      icon: Building2,
      description: "Total property listings",
      href: "/admin/properties",
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Enquiries",
      value: stats?.totalEnquiries ?? 0,
      icon: MessageSquare,
      description: "Buyer enquiries",
      href: "/admin/enquiries",
      iconClass: "bg-purple-50 text-purple-600",
    },
    {
      label: "Visits",
      value: stats?.totalVisits ?? 0,
      icon: CalendarDays,
      description: "Scheduled property visits",
      href: "/admin/visits",
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      label: "Active Users",
      value: stats?.activeUsers ?? 0,
      icon: TrendingUp,
      description: "Currently active accounts",
      href: "/admin/users",
      iconClass: "bg-cyan-50 text-cyan-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={18}
                  className="text-slate-500"
                />

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Admin Panel
                </p>
              </div>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Dashboard
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Monitor users, properties, enquiries and
                visits across Dwellify.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-950 px-5 py-4 text-white">
              <p className="text-xs font-medium text-slate-400">
                Published Properties
              </p>

              <p className="mt-1 text-2xl font-bold">
                {loading
                  ? "—"
                  : stats?.publishedProperties ?? 0}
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

        {/* Stats */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.label}
                to={card.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.label}
                    </p>

                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                      {loading
                        ? "—"
                        : card.value.toLocaleString(
                            "en-IN"
                          )}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {card.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconClass}`}
                  >
                    <Icon size={20} />
                  </div>

                </div>

                <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-slate-500 transition group-hover:text-slate-950">
                  Manage
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}

        </div>

        {/* Overview */}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          {/* Users overview */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-slate-950">
                  User Overview
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Current Dwellify account distribution.
                </p>
              </div>

              <Users
                size={20}
                className="text-slate-400"
              />
            </div>

            <div className="mt-6 space-y-5">

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">
                    Buyers
                  </span>

                  <span className="font-semibold text-slate-900">
                    {loading
                      ? "—"
                      : stats?.totalBuyers ?? 0}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-900 transition-all"
                    style={{
                      width:
                        stats?.totalUsers > 0
                          ? `${
                              (stats.totalBuyers /
                                stats.totalUsers) *
                              100
                            }%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">
                    Sellers
                  </span>

                  <span className="font-semibold text-slate-900">
                    {loading
                      ? "—"
                      : stats?.totalSellers ?? 0}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{
                      width:
                        stats?.totalUsers > 0
                          ? `${
                              (stats.totalSellers /
                                stats.totalUsers) *
                              100
                            }%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

            </div>

          </div>

          {/* Quick Actions */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6">

            <div>
              <h2 className="font-semibold text-slate-950">
                Quick Actions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Quickly access the main management areas.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">

              <Link
                to="/admin/users"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <Users
                  size={18}
                  className="text-slate-600"
                />

                <span className="text-sm font-semibold text-slate-800">
                  Manage Users
                </span>
              </Link>

              <Link
                to="/admin/properties"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <Building2
                  size={18}
                  className="text-slate-600"
                />

                <span className="text-sm font-semibold text-slate-800">
                  Manage Properties
                </span>
              </Link>

              <Link
                to="/admin/visits"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <CalendarDays
                  size={18}
                  className="text-slate-600"
                />

                <span className="text-sm font-semibold text-slate-800">
                  View Visits
                </span>
              </Link>

              <Link
                to="/admin/enquiries"
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <MessageSquare
                  size={18}
                  className="text-slate-600"
                />

                <span className="text-sm font-semibold text-slate-800">
                  View Enquiries
                </span>
              </Link>

            </div>

          </div>

        </div>

        {/* Bottom banner */}

        <div className="mt-8 overflow-hidden rounded-2xl bg-slate-950 p-7 text-white">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} />

                <span className="text-sm font-semibold">
                  Dwellify Administration
                </span>
              </div>

              <h2 className="mt-2 text-xl font-bold">
                Keep the marketplace healthy and trusted.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                Review accounts, property listings, enquiries
                and scheduled visits from one centralized panel.
              </p>
            </div>

            <Link
              to="/admin/users"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Manage users
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;