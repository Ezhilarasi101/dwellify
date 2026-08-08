import { Link } from "react-router-dom";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";

import useWishlist from "@/hooks/useWishlist";
import PropertyCard from "@/components/property/PropertyCard";
import { ROUTES } from "@/constants/routes";

function Wishlist() {
  const {
    wishlist,
    wishlistCount,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.PROPERTIES}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-950"
          >
            <ArrowLeft size={17} />
            Browse properties
          </Link>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Heart size={20} fill="currentColor" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Your collection
                  </p>

                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Wishlist
                  </h1>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500">
                {wishlistCount === 0
                  ? "You haven't saved any properties yet."
                  : `${wishlistCount} ${
                      wishlistCount === 1
                        ? "property"
                        : "properties"
                    } saved`}
              </p>
            </div>

            {wishlistCount > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={16} />
                Clear wishlist
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        {wishlistCount === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <Heart size={25} className="text-slate-400" />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-950">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Found a property you love? Tap the heart icon to save it
              here and come back to it later.
            </p>

            <Link
              to={ROUTES.PROPERTIES}
              className="mt-7 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Explore properties
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((property) => (
              <div key={property.id} className="relative">
                <PropertyCard
                  property={property}
                  isWishlisted={true}
                  onWishlist={() =>
                    removeFromWishlist(property.id)
                  }
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Wishlist;