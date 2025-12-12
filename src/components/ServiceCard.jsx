import { useState } from "react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden hover-lift">
      {/* Image */}
      <div className="relative h-44 sm:h-52">
        {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" />}
        <img
          src={service.image}
          alt={service.name}
          className={`h-full w-full object-cover ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImgLoaded(true)}
        />

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />

        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="badge badge-neutral">{service.category}</span>
          <span className="badge badge-ghost bg-white/70 border border-white/40">
            ⭐ {service.rating}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-black text-lg leading-snug">{service.name}</h3>

        <div className="mt-3 flex items-center justify-between text-sm">
          <p className="opacity-70">Starting from</p>
          <p className="font-black">
            ৳ {service.startingFrom.toLocaleString()}+
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <p className="opacity-70">Typical duration</p>
          <p className="font-semibold">{service.duration}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            to="/services"
            className="btn btn-neutral text-white btn-sm rounded-xl flex-1"
          >
            View details
          </Link>
          <button className="btn btn-outline btn-sm rounded-xl">Save</button>
        </div>
      </div>
    </div>
  );
}
