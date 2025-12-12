import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link to="/" className="text-2xl font-black tracking-tight">
          StyleDecor
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: nice info panel */}
          <div className="hidden md:block">
            <div className="rounded-3xl border-2 border-black p-10 bg-[#E6E7FF] shadow-[6px_6px_0_0_#000]">
              <div className="badge badge-outline border-black">* AUTH</div>
              <h2 className="mt-4 text-4xl font-black leading-tight">
                Book smart. <br /> Decorate better.
              </h2>
              <p className="mt-3 text-base-content/80">
                Login to book services, pay securely, and track status.
              </p>
            </div>
          </div>

          {/* Right: outlet */}
          <div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
