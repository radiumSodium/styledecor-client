import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import ServiceCard from "../../components/ServiceCard";

export default function Services() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(50000);

  const categories = [
    "Home",
    "Wedding",
    "Corporate",
    "Birthday",
    "Holud",
    "Consultation",
  ];

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        setLoading(true);
        setErrorMsg("");

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/services`,
          {
            params: { search, category, min, max },
          }
        );

        // ✅ normalize response:
        // supports: res.data = []  OR  res.data = { data: [] }
        const payload = res.data;
        const list = Array.isArray(payload) ? payload : payload?.data;

        if (!ignore) setItems(Array.isArray(list) ? list : []);
      } catch (err) {
        if (!ignore) {
          const msg =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to load services";
          setErrorMsg(msg);
          setItems([]); // ✅ keep type consistent
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [search, category, min, max]);

  // ✅ always an array
  const shown = useMemo(() => (Array.isArray(items) ? items : []), [items]);

  return (
    <div className="container-max py-10">
      <div className="flex flex-col md:flex-row gap-4 md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">
            Services
          </h1>
          <p className="mt-2 opacity-70">
            Search and filter packages by type and budget.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 grid lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <label className="text-sm font-semibold">Search</label>
          <input
            className="input input-bordered w-full rounded-xl mt-2"
            placeholder="Search services (e.g., wedding, home...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-semibold">Category</label>
          <select
            className="select select-bordered w-full rounded-xl mt-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold">Budget (BDT)</label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <input
              type="number"
              className="input input-bordered rounded-xl"
              value={min}
              onChange={(e) => setMin(Number(e.target.value))}
              placeholder="Min"
              min={0}
            />
            <input
              type="number"
              className="input input-bordered rounded-xl"
              value={max}
              onChange={(e) => setMax(Number(e.target.value))}
              placeholder="Max"
              min={0}
            />
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="mt-6 alert alert-error">
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Grid */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden"
              >
                <div className="h-44 bg-base-200 skeleton-shimmer" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-2/3 bg-base-200 skeleton-shimmer rounded" />
                  <div className="h-4 w-1/2 bg-base-200 skeleton-shimmer rounded" />
                  <div className="h-10 bg-base-200 skeleton-shimmer rounded-xl" />
                </div>
              </div>
            ))
          : shown.map((s) => (
              <ServiceCard key={s?._id || s?.id} service={mapService(s)} />
            ))}
      </div>

      {!loading && !errorMsg && shown.length === 0 && (
        <p className="mt-8 opacity-70">No services found for your filters.</p>
      )}
    </div>
  );
}

function mapService(s) {
  // supports API schema
  if (s?.service_name) {
    return {
      id: s._id,
      name: s.service_name,
      category: s.service_category,
      startingFrom: s.cost,
      duration: s.unit || "Per package",
      rating: s.rating || 4.7,
      image:
        s.image ||
        "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=80",
    };
  }

  // supports mock schema
  return s;
}
