import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import axiosSecure from "../../api/axiosSecure";
import toast from "react-hot-toast";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [serviceMode, setServiceMode] = useState("consultation");

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/services/${id}`
        );
        if (!ignore) setService(res.data);
      } catch (err) {
        toast.error("Failed to load service details");
        if (!ignore) setService(null);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleBook = async () => {
    if (!user) {
      navigate("/auth/login", {
        state: { from: { pathname: `/services/${id}` } },
      });
      return;
    }

    if (!date || !location) {
      toast.error("Please add date and location");
      return;
    }

    if (!service?._id) {
      toast.error("Service not loaded yet");
      return;
    }

    try {
      const payload = {
        userEmail: user.email,
        userName: user.displayName || "User",
        serviceId: service._id,
        serviceName: service.service_name,
        cost: service.cost,
        date,
        location,
        serviceMode,
      };

      await axiosSecure.post("/bookings", payload);
      toast.success("Booking created!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <div className="container-max py-10">Loading...</div>;
  if (!service) return <div className="container-max py-10">Not found</div>;

  return (
    <div className="container-max py-10">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden">
          <div className="h-72 bg-base-200">
            <img
              src={
                service.image ||
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
              }
              alt={service.service_name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6">
            <h1 className="text-3xl font-black">{service.service_name}</h1>
            <p className="mt-2 opacity-70">
              {service.description || "No description yet."}
            </p>

            <div className="mt-5 flex items-center justify-between">
              <p className="opacity-70">Cost</p>
              <p className="font-black text-xl">
                ৳ {service.cost?.toLocaleString()}
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="opacity-70">Unit</p>
              <p className="font-semibold">{service.unit || "Package"}</p>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-200 rounded-2xl p-6">
          <h2 className="text-2xl font-black">Book this service</h2>
          <p className="mt-2 opacity-70">Login required to confirm booking.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-semibold">Your Email</label>
              <input
                className="input input-bordered w-full rounded-xl mt-2"
                value={user?.email || ""}
                readOnly
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Date</label>
              <input
                className="input input-bordered w-full rounded-xl mt-2"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Location</label>
              <input
                className="input input-bordered w-full rounded-xl mt-2"
                placeholder="Venue / Address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Service Mode</label>
              <select
                className="select select-bordered w-full rounded-xl mt-2"
                value={serviceMode}
                onChange={(e) => setServiceMode(e.target.value)}
              >
                <option value="consultation">Consultation</option>
                <option value="onsite">On-site Service</option>
              </select>
            </div>

            <button
              className="btn btn-primary rounded-xl w-full"
              onClick={handleBook}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
