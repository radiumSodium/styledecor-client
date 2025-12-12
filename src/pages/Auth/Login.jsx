import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Logged in!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="card-soft p-8 md:p-10">
      <h1 className="text-3xl font-black tracking-tight">Welcome back</h1>
      <p className="mt-2 opacity-70">Login to manage bookings & payments.</p>

      <form onSubmit={handleLogin} className="mt-7 space-y-4">
        <div>
          <label className="text-sm font-semibold">Email</label>
          <input
            name="email"
            type="email"
            className="input input-bordered w-full rounded-xl mt-2"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Password</label>
          <input
            name="password"
            type="password"
            className="input input-bordered w-full rounded-xl mt-2"
            placeholder="••••••••"
            required
          />
        </div>

        <button className="btn-primary-soft w-full">Login</button>

        <div className="divider opacity-60">or</div>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn-outline-soft w-full"
        >
          Continue with Google
        </button>
      </form>

      <p className="mt-6 text-sm opacity-70">
        Don’t have an account?{" "}
        <Link to="/auth/register" className="link link-hover font-semibold">
          Create one
        </Link>
      </p>
    </div>
  );
}
