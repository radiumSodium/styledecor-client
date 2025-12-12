import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

export default function Register() {
  const { register, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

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
    <div className="card-soft p-8 md:p-10">
      <h1 className="text-3xl font-black tracking-tight">Create account</h1>
      <p className="mt-2 opacity-70">Start booking services in minutes.</p>

      <form onSubmit={handleRegister} className="mt-7 space-y-4">
        <div>
          <label className="text-sm font-semibold">Full name</label>
          <input
            name="name"
            className="input input-bordered w-full rounded-xl mt-2"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Photo URL (optional)</label>
          <input
            name="photo"
            className="input input-bordered w-full rounded-xl mt-2"
            placeholder="Later: ImageBB/Cloudinary URL"
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Email</label>
          <input
            name="email"
            type="email"
            className="input input-bordered w-full rounded-xl mt-2"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Password</label>
          <input
            name="password"
            type="password"
            className="input input-bordered w-full rounded-xl mt-2"
            required
          />
        </div>

        <button className="btn-primary-soft w-full">Create account</button>
      </form>

      <p className="mt-6 text-sm opacity-70">
        Already have an account?{" "}
        <Link to="/auth/login" className="link link-hover font-semibold">
          Login
        </Link>
      </p>
    </div>
  );
}
