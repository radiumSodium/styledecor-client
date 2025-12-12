import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-full font-medium ${
    isActive ? "bg-base-200 border-2 border-black" : "hover:bg-base-200"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="border-b-2 border-black bg-base-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tight">
          StyleDecor
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navClass}>
            Services
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navClass}>
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!user ? (
            <Link
              to="/auth/login"
              className="btn btn-sm rounded-2xl border-2 border-black bg-base-100 shadow-[4px_4px_0_0_#000]"
            >
              Login
            </Link>
          ) : (
            <div className="dropdown dropdown-end">
              <label
                tabIndex={0}
                className="btn btn-sm rounded-2xl border-2 border-black bg-base-100"
              >
                {user?.displayName || "Profile"}
              </label>
              <ul
                tabIndex={0}
                className="dropdown-content mt-3 p-2 menu bg-base-100 border-2 border-black rounded-2xl w-52 shadow-[6px_6px_0_0_#000]"
              >
                <li>
                  <Link to="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <button onClick={logout}>Logout</button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
