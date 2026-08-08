import { Link } from "react-router-dom";
import { ArrowLeft, Building2 } from "lucide-react";

import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LoginForm from "@/components/forms/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto flex min-h-[calc(100vh-160px)] max-w-6xl items-center justify-center px-5 py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">

          {/* Left side */}
          <div className="hidden bg-slate-950 p-10 text-white md:flex md:flex-col md:justify-between">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-950">
                  <Building2 size={22} />
                </div>

                <div>
                  <div className="text-xl font-bold">Dwellify</div>
                  <div className="text-[9px] uppercase tracking-[0.25em] text-slate-400">
                    Find your place
                  </div>
                </div>
              </div>

              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-400">
                Welcome back
              </p>

              <h1 className="text-4xl font-bold leading-tight">
                Find a place
                <br />
                you&apos;ll love to call home.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
                Sign in to manage your saved properties, scheduled visits,
                and property discoveries from one place.
              </p>
            </div>

            <div className="text-sm text-slate-500">
              Discover. Compare. Connect.
            </div>
          </div>

          {/* Right side */}
          <div className="p-7 sm:p-10">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft size={17} />
              Back to home
            </Link>

            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                Welcome back
              </h2>

              <p className="mt-2 text-slate-500">
                Sign in to continue to your Dwellify account.
              </p>
            </div>

            <LoginForm />

            <p className="mt-7 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-slate-900 hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;