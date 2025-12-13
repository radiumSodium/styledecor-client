import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-xl text-sm font-semibold transition ${
    isActive ? "bg-base-200" : "hover:bg-base-200/70"
  }`;

export default function Dashboard() {
  return (
    <div className="container-max py-10">
      <h1 className="text-3xl font-black">Dashboard</h1>

      <div className="mt-6 grid lg:grid-cols-4 gap-6">
        <aside className="card bg-base-100 border border-base-200 rounded-2xl p-4">
          <nav className="flex lg:flex-col gap-2">
            <NavLink to="/dashboard" end className={linkClass}>
              My Profile
            </NavLink>
            <NavLink to="/dashboard/bookings" className={linkClass}>
              My Bookings
            </NavLink>
            <NavLink to="/dashboard/payments" className={linkClass}>
              Payment History
            </NavLink>
          </nav>
        </aside>

        <main className="lg:col-span-3">
          <div className="card bg-base-100 border border-base-200 rounded-2xl p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
