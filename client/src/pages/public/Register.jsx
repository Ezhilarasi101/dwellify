import { Link } from "react-router-dom";
import { ArrowLeft, Building2 } from "lucide-react";

import RegisterForm from "@/components/forms/RegisterForm";

const Register = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-2">

          {/* Branding */}
          <div className="relative hidden overflow-hidden bg-slate-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

            <div className="relative z-10">
              <Link
                to="/"
                className="inline-flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-900">
                  <Building2 size={22} />
                </div>

                <span className="text-xl font-bold">
                  Dwellify
                </span>
              </Link>
            </div>

            <div className="relative z-10 max-w-md">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
                Your next chapter
              </p>

              <h2 className="text-4xl font-bold leading-tight">
                Your next home is closer than you think.
              </h2>

              <p className="mt-5 leading-7 text-slate-400">
                Create your Dwellify account and discover properties,
                save favourites, connect with sellers, and schedule visits.
              </p>
            </div>

            <p className="relative z-10 text-sm text-slate-500">
              © {new Date().getFullYear()} Dwellify
            </p>
          </div>

          {/* Register */}
          <div className="p-7 sm:p-10 lg:p-12">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Create your account
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Join Dwellify and start discovering your next property.
              </p>
            </div>

            <RegisterForm />

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-slate-900 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;