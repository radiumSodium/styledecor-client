import { useLocation, useNavigate, Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      await login(email, password);
      toast.success("Logged in!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await googleLogin();
      toast.success("Logged in with Google!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="rounded-3xl border-2 border-black p-8 bg-base-100 shadow-[8px_8px_0_0_#000]">
      <h1 className="text-3xl font-black">Login</h1>
      <p className="mt-2 opacity-70">Access booking & dashboard.</p>

      <form onSubmit={handleLogin} className="mt-6 space-y-4">
        <div>
          <label className="font-semibold">Email</label>
          <input
            name="email"
            type="email"
            className="input input-bordered w-full border-2 border-black rounded-2xl"
            required
          />
        </div>
        <div>
          <label className="font-semibold">Password</label>
          <input
            name="password"
            type="password"
            className="input input-bordered w-full border-2 border-black rounded-2xl"
            required
          />
        </div>

        <button className="btn w-full rounded-2xl border-2 border-black bg-base-100 shadow-[6px_6px_0_0_#000]">
          Login
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn btn-outline w-full rounded-2xl border-2 border-black"
        >
          Continue with Google
        </button>
      </form>

      <p className="mt-4 text-sm opacity-70">
        New here?{" "}
        <Link to="/auth/register" className="link">
          Create account
        </Link>
      </p>
    </div>
  );
}
