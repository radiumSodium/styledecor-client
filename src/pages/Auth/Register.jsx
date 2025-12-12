import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

export default function Register() {
  const { register, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value; // later you’ll upload to ImageBB/Cloudinary
    const email = form.email.value;
    const password = form.password.value;

    try {
      await register(email, password);
      await updateUserProfile(name, photo);
      toast.success("Account created!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="rounded-3xl border-2 border-black p-8 bg-base-100 shadow-[8px_8px_0_0_#000]">
      <h1 className="text-3xl font-black">Register</h1>
      <p className="mt-2 opacity-70">Create account to book services.</p>

      <form onSubmit={handleRegister} className="mt-6 space-y-4">
        <div>
          <label className="font-semibold">Name</label>
          <input
            name="name"
            className="input input-bordered w-full border-2 border-black rounded-2xl"
            required
          />
        </div>
        <div>
          <label className="font-semibold">Photo URL</label>
          <input
            name="photo"
            className="input input-bordered w-full border-2 border-black rounded-2xl"
            placeholder="Later use ImageBB/Cloudinary URL"
          />
        </div>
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
          Register
        </button>
      </form>

      <p className="mt-4 text-sm opacity-70">
        Already have an account?{" "}
        <Link to="/auth/login" className="link">
          Login
        </Link>
      </p>
    </div>
  );
}
