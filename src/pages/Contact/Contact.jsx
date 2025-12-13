import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }

    // UI-only for now (no backend)
    toast.success("Message sent (mock) ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page-bg">
      <section className="section">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <p className="text-sm font-semibold opacity-70">Contact</p>
              <h1 className="mt-2 text-4xl md:text-5xl font-black tracking-tight">
                Let’s plan something beautiful
              </h1>
              <p className="mt-4 text-base md:text-lg opacity-80 max-w-xl">
                Tell us about your home or ceremony, preferred date, and
                location. We’ll reply with package suggestions and availability.
              </p>

              <div className="mt-8 grid gap-4">
                <div className="card bg-base-100 border border-base-200 rounded-2xl p-5">
                  <p className="text-sm opacity-70">Email</p>
                  <p className="font-black">support@styledecor.com</p>
                </div>
                <div className="card bg-base-100 border border-base-200 rounded-2xl p-5">
                  <p className="text-sm opacity-70">Phone</p>
                  <p className="font-black">+880 1XXX-XXXXXX</p>
                </div>
                <div className="card bg-base-100 border border-base-200 rounded-2xl p-5">
                  <p className="text-sm opacity-70">Working Hours</p>
                  <p className="font-black">Sat–Thu • 10:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 border border-base-200 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-black">Send a message</h2>
              <p className="mt-2 opacity-70">
                This form is UI-only now. We’ll connect it to backend later.
              </p>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="text-sm font-semibold">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="input input-bordered w-full rounded-xl mt-2"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    className="input input-bordered w-full rounded-xl mt-2"
                    placeholder="you@email.com"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    className="textarea textarea-bordered w-full rounded-xl mt-2 min-h-[140px]"
                    placeholder="Write details about your event..."
                  />
                </div>

                <button
                  className="btn btn-primary rounded-xl w-full"
                  type="submit"
                >
                  Send Message
                </button>

                <p className="text-xs opacity-60">
                  By sending, you agree to be contacted about your booking
                  request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
