import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import axiosSecure from "../../api/axiosSecure";
import toast from "react-hot-toast";

export default function MyBookings() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

const load = async () => {
  if (!user?.email) return;
  setLoading(true);
  const res = await axiosSecure.get(`/bookings?email=${user.email}`);
  setItems(res.data);
  setLoading(false);
};

  useEffect(() => {
    if (user?.email) load();
  }, [user?.email]);

const cancelBooking = async (id) => {
  try {
    await axiosSecure.delete(`/bookings/${id}`);
    toast.success("Booking cancelled");
    load();
  } catch (err) {
    toast.error(err?.response?.data?.message || "Cancel failed");
  }
};

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-black">My Bookings</h2>

      <div className="mt-4 overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Date</th>
              <th>Status</th>
              <th>Paid</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b._id}>
                <td className="font-semibold">{b.serviceName}</td>
                <td>{b.date}</td>
                <td>{b.status}</td>
                <td>{b.paid ? "Yes" : "No"}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline rounded-xl"
                    onClick={() => cancelBooking(b._id)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan="5" className="opacity-70">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
