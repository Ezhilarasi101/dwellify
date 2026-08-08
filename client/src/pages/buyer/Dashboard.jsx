import {
  ArrowRight,
  Heart,
  Home,
  Search,
  CalendarDays,
  Loader2,
} from "lucide-react";

import { Link } from "react-router-dom";

import { ROUTES } from "@/constants/routes";
import useAuth from "@/hooks/useAuth";
import useWishlist from "@/hooks/useWishlist";

function Dashboard() {
  const { user } = useAuth();

  const {
    wishlistCount,
    loading: wishlistLoading,
  } = useWishlist();

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =========================================
          HEADER
      ========================================== */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Buyer Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Welcome
            {user?.name ? `, ${user.name}` : ""}!
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Manage your saved properties, visits and
            property discoveries from one place.
          </p>

        </div>
      </section>

      {/* =========================================
          DASHBOARD CONTENT
      ========================================== */}

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">

        {/* =======================================
            STATS
        ======================================== */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Wishlist */}

          <Link
            to={ROUTES.BUYER_WISHLIST}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                <Heart
                  size={20}
                  className="text-slate-800"
                />
              </div>

              <ArrowRight
                size={18}
                className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900"
              />

            </div>

            <div className="mt-6 flex items-end justify-between">

              <div>
                <h2 className="font-bold text-slate-950">
                  My Wishlist
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  View the properties you've saved for later.
                </p>
              </div>

              <div className="text-right">

                {wishlistLoading ? (
                  <Loader2
                    size={20}
                    className="animate-spin text-slate-400"
                  />
                ) : (
                  <p className="text-3xl font-bold text-slate-950">
                    {wishlistCount}
                  </p>
                )}

                <p className="text-xs text-slate-400">
                  saved
                </p>

              </div>

            </div>
          </Link>

          {/* Explore */}

          <Link
            to={ROUTES.PROPERTIES}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                <Search
                  size={20}
                  className="text-slate-800"
                />
              </div>

              <ArrowRight
                size={18}
                className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900"
              />

            </div>

            <h2 className="mt-6 font-bold text-slate-950">
              Explore Properties
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Discover homes, apartments and villas on Dwellify.
            </p>

          </Link>

          {/* Visits */}

          <Link
            to={ROUTES.BUYER_VISITS}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                <CalendarDays
                  size={20}
                  className="text-slate-800"
                />
              </div>

              <ArrowRight
                size={18}
                className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900"
              />

            </div>

            <h2 className="mt-6 font-bold text-slate-950">
              My Visits
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Keep track of your scheduled property visits.
            </p>

            <div className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Coming next
            </div>

          </Link>

        </div>

        {/* =======================================
            QUICK ACTION
        ======================================== */}

        <div className="mt-8 overflow-hidden rounded-2xl bg-slate-950 p-7 text-white">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <div className="flex items-center gap-2">
                <Home size={18} />

                <span className="text-sm font-semibold">
                  Find your next home
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-bold">
                Your perfect property could be one search away.
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Browse verified listings and shortlist the homes
                that match your preferences.
              </p>

            </div>

            <Link
              to={ROUTES.PROPERTIES}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Browse properties
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

        {/* =======================================
            SAVED PROPERTIES PREVIEW
        ======================================== */}

        {wishlistCount > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Your saved properties
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  You currently have{" "}
                  <strong className="text-slate-900">
                    {wishlistCount}
                  </strong>{" "}
                  {wishlistCount === 1
                    ? "property"
                    : "properties"}{" "}
                  in your wishlist.
                </p>
              </div>

              <Link
                to={ROUTES.BUYER_WISHLIST}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:underline"
              >
                View wishlist
                <ArrowRight size={15} />
              </Link>

            </div>

          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;