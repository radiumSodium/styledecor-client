import useAuth from "../../hooks/useAuth";

export default function MyProfile() {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-xl font-black">My Profile</h2>
      <p className="mt-2 opacity-70">Name: {user?.displayName}</p>
      <p className="opacity-70">Email: {user?.email}</p>
    </div>
  );
}
