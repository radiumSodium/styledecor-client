import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  const { role, roleLoading } = useRole();

  if (loading || roleLoading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (role !== "admin") return <Navigate to="/" replace />;
  return children;
}
