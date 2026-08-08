import {
  UserRound,
  Mail,
  Phone,
} from "lucide-react";

function Profile() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Buyer dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your Dwellify account information.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white">
              <UserRound size={24} />
            </div>

            <div>
              <h2 className="font-bold text-slate-950">
                Dwellify User
              </h2>

              <p className="text-sm text-slate-500">
                Buyer account
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <UserRound size={17} className="text-slate-400" />

                <span className="text-sm text-slate-600">
                  Dwellify User
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Mail size={17} className="text-slate-400" />

                <span className="text-sm text-slate-600">
                  user@dwellify.com
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Phone size={17} className="text-slate-400" />

                <span className="text-sm text-slate-600">
                  +91 98765 43210
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;