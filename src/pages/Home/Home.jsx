import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#E6E7FF] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="badge badge-outline border-black">* HELLO!</div>
            <h1 className="mt-4 text-5xl font-black leading-tight">
              Smart Home & Ceremony{" "}
              <span className="underline decoration-4">Decor</span> Booking.
            </h1>
            <p className="mt-4 text-base-content/80">
              Browse services, pick a time slot, pay securely, and track your
              project status.
            </p>

            <div className="mt-6 flex gap-3">
              <Link
                to="/services"
                className="btn rounded-2xl border-2 border-black bg-base-100 shadow-[6px_6px_0_0_#000]"
              >
                Book Decoration Service
              </Link>
              <Link
                to="/services"
                className="btn btn-ghost rounded-2xl border-2 border-black"
              >
                See Packages
              </Link>
            </div>
          </motion.div>

          {/* Right “card” (photo/illustration later) */}
          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-[28px] border-2 border-black bg-[#B7A7FF]/40 shadow-[8px_8px_0_0_#000] p-6">
              <div className="h-64 rounded-2xl border-2 border-black bg-base-100 grid place-items-center">
                <span className="opacity-60">Hero Image / Illustration</span>
              </div>
              <div className="mt-4 flex justify-between">
                <span className="badge border-black">Home</span>
                <span className="badge border-black">Wedding</span>
                <span className="badge border-black">Office</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview (dynamic later) */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center">
          <div className="badge badge-outline border-black">* SERVICES</div>
          <h2 className="mt-3 text-4xl font-black">
            Pick a package that matches your event.
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {[
            { title: "Wedding Decoration", bg: "bg-[#FDE2F3]" },
            { title: "Home Interior Setup", bg: "bg-[#E7FCE0]" },
            { title: "Office / Seminar", bg: "bg-[#DCEBFF]" },
            { title: "Birthday / Surprise", bg: "bg-[#E6E7FF]" },
          ].map((s) => (
            <div
              key={s.title}
              className={`${s.bg} rounded-3xl border-2 border-black p-6 shadow-[6px_6px_0_0_#000]`}
            >
              <h3 className="text-xl font-black">{s.title}</h3>
              <p className="mt-2 opacity-70">
                Short description here. Later load from server and show price +
                image.
              </p>
              <div className="mt-4">
                <Link
                  to="/services"
                  className="btn btn-sm rounded-2xl border-2 border-black bg-base-100"
                >
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Decorators preview (dynamic later) */}
      <section className="bg-base-100 border-y-2 border-black">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="text-center">
            <div className="badge badge-outline border-black">
              * TOP DECORATORS
            </div>
            <h2 className="mt-3 text-4xl font-black">
              Trusted pros with specialties.
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl border-2 border-black p-6 shadow-[6px_6px_0_0_#000]"
              >
                <div className="h-14 w-14 rounded-full border-2 border-black bg-base-200" />
                <h3 className="mt-4 font-black text-lg">Decorator {i}</h3>
                <p className="text-sm opacity-70">
                  Specialty: Wedding • Floral • Lighting
                </p>
                <p className="text-sm mt-2">⭐ 4.{i} / 5</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section (later React Leaflet) */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center">
          <div className="badge badge-outline border-black">* COVERAGE MAP</div>
          <h2 className="mt-3 text-4xl font-black">We cover your area.</h2>
        </div>

        <div className="mt-10 rounded-3xl border-2 border-black shadow-[8px_8px_0_0_#000] overflow-hidden">
          <div className="h-72 bg-base-200 grid place-items-center">
            React Leaflet Map will be here
          </div>
        </div>
      </section>
    </div>
  );
}
