import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">

      {/* Hero */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              <MessageSquare size={14} />
              Contact Dwellify
            </div>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Let's talk about
              your property journey.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              Have a question about a property, listing,
              enquiry or your Dwellify account? We're here
              to help.
            </p>

          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Contact information */}
          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Get in touch
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              We're here to help.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Whether you're looking for your next home or
              managing a property listing, reach out to our
              team and we'll help you find the right
              direction.
            </p>

            <div className="mt-8 space-y-4">

              {/* Email */}
              <a
                href="mailto:support@dwellify.com"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Email
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    support@dwellify.com
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="ml-auto text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900"
                />
              </a>

              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Phone
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    +91 98765 43210
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="ml-auto text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Chennai, Tamil Nadu
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Contact form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Send us a message
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                How can we help?
              </h2>
            </div>

            <form
              className="mt-7 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                alert(
                  "Thanks for contacting Dwellify! We'll get back to you soon."
                );
              }}
            >

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Your name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="What can we help you with?"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-semibold text-slate-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us how we can help..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Send message
                <ArrowRight size={16} />
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                We typically respond within one business day.
              </p>

            </form>

          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-center sm:px-10">

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Looking for a property instead?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Browse available properties and find a home
            that fits what you're looking for.
          </p>

          <Link
            to="/properties"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            Browse properties
            <ArrowRight size={16} />
          </Link>

        </div>

      </main>
    </div>
  );
}

export default Contact;