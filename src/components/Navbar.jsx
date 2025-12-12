import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive ? "bg-base-200" : "hover:bg-base-200/70"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur border-b border-base-200">
      <div className="container-max h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-neutral text-neutral-content grid place-items-center font-black">
            SD
          </div>
          <div className="leading-tight">
            <p className="font-black tracking-tight">StyleDecor</p>
            <p className="text-xs opacity-60 -mt-0.5">Home & Event Decor</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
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
        </nav>

        <div className="flex items-center gap-2">
          {!user ? (
            <Link
              to="/auth/login"
              className="btn-primary-soft text-white btn-sm"
            >
              Login
            </Link>
          ) : (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-sm rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-base-200 overflow-hidden">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="profile"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <span className="hidden sm:block text-sm font-medium">
                    {user?.displayName || "Account"}
                  </span>
                </div>
              </label>
              <ul
                tabIndex={0}
                className="dropdown-content mt-3 p-2 menu bg-base-100 border border-base-200 rounded-xl w-52 shadow-lg"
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
    </header>
  );
}
