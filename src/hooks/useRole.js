import { useEffect, useState } from "react";
import axiosSecure from "../api/axiosSecure";
import useAuth from "./useAuth";

export default function useRole() {
  const { user } = useAuth();
  const [role, setRole] = useState("user");
  const [roleLoading, setRoleLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.email) {
        setRole("user");
        setRoleLoading(false);
        return;
      }
      setRoleLoading(true);
      const res = await axiosSecure.get(`/users/role?email=${user.email}`);
      setRole(res.data.role);
      setRoleLoading(false);
    };

    load();
  }, [user?.email]);

  return { role, roleLoading };
}
