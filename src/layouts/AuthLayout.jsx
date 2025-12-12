import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen">
      <div className="container-max py-6 flex items-center justify-between">
        <Link to="/" className="font-black tracking-tight text-lg">
          StyleDecor
        </Link>
        <Link to="/" className="text-sm opacity-70 hover:opacity-100">
          ← Back to Home
        </Link>
      </div>

      <div className="container-max pb-12 grid lg:grid-cols-2 gap-10 items-stretch">
        {/* Brand panel */}
        <div className="hidden lg:block">
          <div className="h-full rounded-2xl border border-base-200 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-base-200/70 via-base-100 to-base-100" />
            <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-neutral/10 blur-3xl" />
            <div className="absolute bottom-10 -left-16 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative p-10">
              <p className="text-sm font-semibold opacity-70">StyleDecor</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight leading-tight">
                Beautiful spaces.
                <span className="block opacity-70">Organized bookings.</span>
              </h1>
              <p className="mt-3 opacity-70 max-w-md">
                Login to book services, pay securely, and track status updates.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
                {[
                  { k: "Consultation", v: "In-studio or online" },
                  { k: "On-site Service", v: "Team assigned by admin" },
                  { k: "Payments", v: "Stripe integration" },
                  { k: "Status Flow", v: "Assigned → Completed" },
                ].map((x) => (
                  <div key={x.k} className="card-glass p-4">
                    <p className="font-black">{x.k}</p>
                    <p className="text-sm opacity-70 mt-1">{x.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form outlet */}
        <div className="flex items-center">
          <div className="w-full">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
