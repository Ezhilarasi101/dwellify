import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Home as HomeIcon,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";


import SearchBar from "@/components/common/SearchBar";
import PropertyGrid from "@/components/property/PropertyGrid";
import { ROUTES } from "@/constants/routes";

const featuredProperties = [
  {
    id: "1",
    title: "Modern 3 BHK Apartment",
    location: "Porur, Chennai",
    price: 8500000,
    type: "Apartment",
    listingType: "For Sale",
    bedrooms: 3,
    bathrooms: 2,
    area: 1450,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    isWishlisted: false,
  },
  {
    id: "2",
    title: "Elegant Garden Villa",
    location: "OMR, Chennai",
    price: 12500000,
    type: "Villa",
    listingType: "For Sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    isWishlisted: false,
  },
  {
    id: "3",
    title: "Cozy 2 BHK Apartment",
    location: "Velachery, Chennai",
    price: 28000,
    type: "Apartment",
    listingType: "For Rent",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
    isWishlisted: false,
  },
];

function Home() {
  const [wishlistedProperties, setWishlistedProperties] = useState([]);

  const handleSearch = (searchData) => {
    const params = new URLSearchParams();

    if (searchData.search) {
      params.set("search", searchData.search);
    }

    if (searchData.location) {
      params.set("location", searchData.location);
    }

    if (searchData.listingType) {
      params.set("listingType", searchData.listingType);
    }

    window.location.href = `${ROUTES.PROPERTIES}?${params.toString()}`;
  };

  const handleWishlist = (property) => {
    setWishlistedProperties((current) => {
      if (current.includes(property.id)) {
        return current.filter((id) => id !== property.id);
      }

      return [...current, property.id];
    });
  };

  const propertiesWithWishlist = featuredProperties.map((property) => ({
    ...property,
    isWishlisted: wishlistedProperties.includes(property.id),
  }));

  return (
    <div className="overflow-hidden bg-white">
      
      <main>
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative min-h-[680px] overflow-hidden bg-slate-950 text-white">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85"
              alt="Beautiful modern home"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-slate-950/65" />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-20 sm:px-6 lg:px-8">
            <div className="w-full max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {/* Badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur-md">
                  <Sparkles size={15} />
                  Find a place that feels like home
                </div>

                {/* Heading */}
                <h1 className="max-w-4xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                  Find your next
                  <span className="block text-slate-300">
                    place to call home.
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  Discover verified properties, compare your options,
                  and find a home that fits your lifestyle and budget.
                </p>
              </motion.div>

              {/* Search */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                }}
                className="mt-10 max-w-5xl"
              >
                <SearchBar onSearch={handleSearch} />
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.4,
                }}
                className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300"
              >
                <span className="text-slate-400">Popular:</span>

                <Link
                  to={`${ROUTES.PROPERTIES}?location=Chennai`}
                  className="transition hover:text-white"
                >
                  Chennai
                </Link>

                <Link
                  to={`${ROUTES.PROPERTIES}?type=Apartment`}
                  className="transition hover:text-white"
                >
                  Apartments
                </Link>

                <Link
                  to={`${ROUTES.PROPERTIES}?type=Villa`}
                  className="transition hover:text-white"
                >
                  Villas
                </Link>

                <Link
                  to={`${ROUTES.PROPERTIES}?listingType=Rent`}
                  className="transition hover:text-white"
                >
                  Rentals
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================
            TRUST STATS
        ====================================================== */}
        <section className="border-b border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-100 lg:grid-cols-4">
            {[
              {
                value: "2,500+",
                label: "Verified Properties",
              },
              {
                value: "1,200+",
                label: "Happy Customers",
              },
              {
                value: "500+",
                label: "Trusted Sellers",
              },
              {
                value: "4.8/5",
                label: "Average Rating",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-4 py-8 text-center sm:py-10"
              >
                <p className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            FEATURED PROPERTIES
        ====================================================== */}
        <section className="bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Curated for you
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Featured properties
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                  Explore some of the most interesting homes currently
                  available on Dwellify.
                </p>
              </div>

              <Link
                to={ROUTES.PROPERTIES}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-900"
              >
                View all properties

                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <PropertyGrid
              properties={propertiesWithWishlist}
              onWishlist={handleWishlist}
            />
          </div>
        </section>

        {/* =====================================================
            WHY DWELLIFY
        ====================================================== */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
              {/* Text */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Why Dwellify
                </p>

                <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  A simpler way to find your perfect home.
                </h2>

                <p className="mt-5 max-w-xl text-base leading-7 text-slate-500">
                  Property discovery, seller listings, ratings, reviews
                  and useful tools — all brought together in one simple
                  experience.
                </p>

                <div className="mt-9 space-y-6">
                  {[
                    {
                      icon: ShieldCheck,
                      title: "Verified listings",
                      description:
                        "Discover properties with reliable listing information and clear details.",
                    },
                    {
                      icon: Users,
                      title: "Trusted community",
                      description:
                        "Use ratings and reviews to make more confident property decisions.",
                    },
                    {
                      icon: Sparkles,
                      title: "Simple discovery",
                      description:
                        "Search, compare and shortlist properties without unnecessary complexity.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                          <Icon size={20} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {item.title}
                          </h3>

                          <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
                    alt="Modern home interior"
                    className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:-left-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white">
                      <CheckCircle2 size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Trusted by buyers
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        Every step made simpler
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            HOW IT WORKS
        ====================================================== */}
        <section className="bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Simple process
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Find your home in three steps
              </h2>

              <p className="mt-4 text-slate-500">
                From discovery to connecting with a seller, Dwellify
                keeps the experience straightforward.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  number: "01",
                  icon: Search,
                  title: "Search",
                  description:
                    "Explore properties by location, property type and listing preference.",
                },
                {
                  number: "02",
                  icon: Building2,
                  title: "Compare",
                  description:
                    "Review property details, amenities, ratings and pricing.",
                },
                {
                  number: "03",
                  icon: HomeIcon,
                  title: "Connect",
                  description:
                    "Save properties you love and connect with the seller.",
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
                        <Icon size={21} />
                      </div>

                      <span className="text-5xl font-bold text-slate-100">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-semibold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            SELLER CTA
        ====================================================== */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl bg-slate-950 px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    For property owners
                  </p>

                  <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
                    Have a property to sell or rent?
                  </h2>

                  <p className="mt-4 max-w-xl leading-7 text-slate-400">
                    Create a seller account and list your property on
                    Dwellify to reach people looking for their next home.
                  </p>
                </div>

                <Link
                  to={ROUTES.REGISTER}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-slate-100"
                >
                  Get started

                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ====================================================== */}
        <section className="bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <HomeIcon size={25} />
            </div>

            <h2 className="mt-7 text-3xl font-bold tracking-tight sm:text-5xl">
              Ready to find your next home?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
              Start exploring properties on Dwellify and take the first
              step toward finding a place you&apos;ll love.
            </p>

            <Link
              to={ROUTES.PROPERTIES}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-slate-100"
            >
              Explore properties

              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      
      
    </div>
  );
}

export default Home;