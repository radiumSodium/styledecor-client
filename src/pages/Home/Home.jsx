import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ServiceCard from "../../components/ServiceCard";
import services from "../../data/services.mock.json";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Home() {
  return (
    <div className="page-bg">
      {/* HERO */}
      <section className="section">
        <div className="container-max grid lg:grid-cols-2 gap-10 items-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full border border-base-300 bg-base-100">
              ✨ Smart Booking • Premium Decor
            </span>

            <h1 className="mt-5 text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Book home & ceremony decoration
              <span className="block text-neutral/60">
                fast, organized, and beautiful.
              </span>
            </h1>

            <p className="mt-4 text-base md:text-lg opacity-80 max-w-xl">
              Explore packages, pick a time slot, choose consultation or on-site
              service, pay securely, and track your project progress from start
              to finish.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="btn btn-primary text-white rounded-xl"
              >
                Book Decoration Service
              </Link>
              <Link to="/services" className="btn btn-outline rounded-xl">
                Explore Packages
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl">
              {[
                { k: "4.8", v: "Average rating" },
                { k: "500+", v: "Projects done" },
                { k: "24/7", v: "Status updates" },
              ].map((s) => (
                <div
                  key={s.k}
                  className="card bg-base-100 border border-base-200 rounded-2xl p-4"
                >
                  <p className="text-xl font-black">{s.k}</p>
                  <p className="text-xs opacity-70 mt-1">{s.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero right: featured + mini grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="lg:justify-self-end w-full"
          >
            <div className="grid gap-6">
              <div className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden">
                <div className="p-5 flex items-center justify-between">
                  <p className="font-semibold">Featured Package</p>
                  <span className="badge badge-success badge-outline">New</span>
                </div>

                <div className="px-5 pb-5">
                  <div className="h-52 rounded-2xl bg-base-200 overflow-hidden">
                    <img
                      src={services[0].image}
                      alt="featured"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-black text-lg">{services[0].name}</p>
                      <p className="text-sm opacity-70">
                        Floral • Lighting • Stage • Seating
                      </p>
                    </div>
                    <p className="font-black text-lg">
                      ৳ {services[0].startingFrom.toLocaleString()}+
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2 flex-wrap">
                    {["Assigned", "Planning", "Setup", "Completed"].map((t) => (
                      <span
                        key={t}
                        className="badge badge-ghost border border-base-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/services"
                    className="btn btn-neutral text-white w-full rounded-xl mt-5"
                  >
                    View details
                  </Link>
                </div>
              </div>

              {/* Mini highlight cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { t: "Consultation", d: "In-studio / Online" },
                  { t: "On-site Service", d: "Team assigned by admin" },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="card bg-base-100 border border-base-200 rounded-2xl p-5"
                  >
                    <p className="font-black text-white">{x.t}</p>
                    <p className="text-sm opacity-70 mt-1 text-white">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section">
        <div className="container-max">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="text-sm font-semibold opacity-70">Services</p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mt-1">
                Choose a service that fits your event
              </h2>
              <p className="mt-2 opacity-70 max-w-2xl">
                Modern packages, transparent pricing, and pro decorators—book in
                minutes.
              </p>
            </div>

            <Link to="/services" className="btn btn-outline rounded-xl">
              Browse all
            </Link>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 t">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE MAP placeholder */}
      <section className="section">
        <div className="container-max">
          <div className="card bg-base-100 border border-base-200 rounded-2xl overflow-hidden">
            <div className="p-6 md:p-8">
              <p className="text-sm font-semibold opacity-70">Coverage</p>
              <h3 className="text-2xl md:text-3xl font-black mt-1">
                Service coverage map
              </h3>
              <p className="mt-2 opacity-70 max-w-2xl">
                React Leaflet map will go here later (from backend coverage
                areas).
              </p>
            </div>
            <div className="h-72 bg-base-200 grid place-items-center">
              <span className="opacity-60">Map Placeholder</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
