import { Link } from "react-router-dom";

export default function About() {
  const points = [
    {
      title: "Smart Booking",
      desc: "Pick date & time, choose consultation or on-site service, and confirm instantly.",
    },
    {
      title: "Decorator Matching",
      desc: "We match you with the right decorator based on specialty, availability, and service type.",
    },
    {
      title: "Status Tracking",
      desc: "Assigned → Planning → Materials Prepared → On the Way → Setup → Completed.",
    },
    {
      title: "Secure Payments",
      desc: "Stripe-powered payments and receipts in your dashboard (coming soon).",
    },
  ];

  return (
    <div className="page-bg">
      <section className="section">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold opacity-70">
                About StyleDecor
              </p>
              <h1 className="mt-2 text-4xl md:text-5xl font-black tracking-tight">
                Modern decoration booking for home & events
              </h1>
              <p className="mt-4 text-base md:text-lg opacity-80 max-w-xl">
                StyleDecor is an appointment & service management system for a
                local decoration company. Explore packages, book services, pay
                securely, and track project progress from one place.
              </p>

              <div className="mt-7 flex gap-3 flex-wrap">
                <Link to="/services" className="btn btn-primary rounded-xl">
                  Explore Services
                </Link>
                <Link to="/contact" className="btn btn-outline rounded-xl">
                  Contact Us
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 max-w-xl">
                {[
                  { k: "500+", v: "Decorations completed" },
                  { k: "4.8", v: "Average rating" },
                  { k: "Fast", v: "Booking workflow" },
                  { k: "Live", v: "Status tracking" },
                ].map((s) => (
                  <div
                    key={s.v}
                    className="card bg-base-100 border border-base-200 rounded-2xl p-4"
                  >
                    <p className="text-xl font-black">{s.k}</p>
                    <p className="text-xs opacity-70 mt-1">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {points.map((p) => (
                <div
                  key={p.title}
                  className="card bg-base-100 border border-base-200 rounded-2xl p-6 hover-lift"
                >
                  <h3 className="font-black text-lg">{p.title}</h3>
                  <p className="mt-2 opacity-70">{p.desc}</p>
                </div>
              ))}

              <div className="card bg-base-100 border border-base-200 rounded-2xl p-6">
                <h3 className="font-black text-lg">Our mission</h3>
                <p className="mt-2 opacity-70">
                  Reduce waiting time, improve coordination, and provide a
                  smooth booking experience for every home and ceremony.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
