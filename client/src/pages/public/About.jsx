import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Heart,
  Home,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-white text-slate-950">

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative overflow-hidden bg-slate-950">

        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-slate-800/40 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-slate-800/30 blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">

          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

            {/* Hero text */}
            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                <Building2 size={14} />
                About Dwellify
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                A simpler way to
                <span className="block text-slate-400">
                  find where you belong.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Dwellify brings property discovery, saved
                listings, enquiries and visits together in
                one seamless experience for buyers and
                sellers.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                <Link
                  to="/properties"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Explore properties
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.09]"
                >
                  Talk to us
                </Link>

              </div>

            </div>

            {/* Hero visual */}
            <div className="relative hidden lg:block">

              <div className="relative mx-auto max-w-md">

                {/* Main card */}
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-2 shadow-2xl backdrop-blur">

                  <div className="relative h-[390px] overflow-hidden rounded-[20px] bg-slate-800">

                    <img
                      src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
                      alt="Modern home"
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                    <div className="absolute bottom-5 left-5 right-5">

                      <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">

                        <div className="flex items-center justify-between">

                          <div>
                            <p className="text-xs text-slate-300">
                              Featured home
                            </p>

                            <p className="mt-1 font-semibold text-white">
                              Designed for living
                            </p>
                          </div>

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950">
                            <Heart
                              size={17}
                              fill="currentColor"
                            />
                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Floating stat */}
                <div className="absolute -bottom-5 -left-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <Home size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Your next home
                      </p>

                      <p className="text-sm font-bold text-slate-950">
                        Starts with a search
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          INTRO / MISSION
      ====================================================== */}
      <section className="bg-white">

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                Why Dwellify
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Property discovery
                shouldn't feel complicated.
              </h2>

            </div>

            <div className="max-w-2xl">

              <p className="text-base leading-8 text-slate-600">
                Finding the right property involves more
                than browsing photos. It is about discovering
                a place that fits your needs, keeping track of
                the properties you love and communicating with
                the people involved.
              </p>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Dwellify is designed to bring these steps
                together. Buyers can explore listings, save
                favourites, send enquiries and schedule
                property visits. Sellers can manage listings
                and respond to potential buyers from one
                connected platform.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-7">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white">
                  <CheckCircle2 size={18} />
                </div>

                <p className="text-sm font-semibold text-slate-700">
                  One platform. A simpler property journey.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          FEATURES
      ====================================================== */}
      <section className="bg-slate-50">

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                The Dwellify experience
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Everything important,
                in one place.
              </h2>

            </div>

            <p className="max-w-md text-sm leading-6 text-slate-500">
              From the first search to a scheduled visit,
              Dwellify keeps the experience organized and
              connected.
            </p>

          </div>


          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {/* Card 1 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Search size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Discover
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Browse properties with clear information
                about pricing, location, features and
                availability.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                Find what fits you
              </div>

            </div>


            {/* Card 2 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Heart size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Shortlist
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Save properties that catch your attention
                and keep your favourites organized in one
                place.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                Keep your favourites close
              </div>

            </div>


            {/* Card 3 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Users size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Connect
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Communicate with property owners and keep
                enquiries and property interactions organized.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                Stay connected
              </div>

            </div>


            {/* Card 4 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Home size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Visit
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Schedule property visits and follow their
                progress without losing track of important
                details.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                See it for yourself
              </div>

            </div>


            {/* Card 5 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <ShieldCheck size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Manage
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Sellers can manage their listings and stay
                on top of incoming buyer activity.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                Built for sellers too
              </div>

            </div>


            {/* Card 6 */}
            <div className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Building2 size={20} />
              </div>

              <h3 className="mt-7 text-lg font-bold">
                Move forward
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Keep your property journey structured from
                discovery to the next step.
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="h-px w-6 bg-slate-300" />
                Make the next move
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          VALUES
      ====================================================== */}
      <section className="bg-white">

        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">

          <div className="grid gap-5 md:grid-cols-3">

            <div className="rounded-3xl border border-slate-200 p-7">

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                01
              </p>

              <h3 className="mt-5 text-lg font-bold">
                Simplicity
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                We believe property platforms should be
                easy to understand and effortless to use.
              </p>

            </div>

            <div className="rounded-3xl border border-slate-200 p-7">

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                02
              </p>

              <h3 className="mt-5 text-lg font-bold">
                Transparency
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Clear information helps buyers make better
                decisions and sellers communicate more
                effectively.
              </p>

            </div>

            <div className="rounded-3xl border border-slate-200 p-7">

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                03
              </p>

              <h3 className="mt-5 text-lg font-bold">
                Connection
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                We bring buyers and sellers together through
                a connected property experience.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="px-5 pb-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-14 text-center sm:px-10 lg:py-20">

          <div className="mx-auto max-w-2xl">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-950">
              <Building2 size={21} />
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your next chapter could
              start here.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              Explore properties, save your favourites and
              take the next step toward finding your place.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

              <Link
                to="/properties"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                Browse properties
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact us
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default About;