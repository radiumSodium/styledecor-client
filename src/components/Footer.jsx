export default function Footer() {
  return (
    <footer className="border-t border-base-200 bg-base-100">
      <div className="container-max py-12 grid md:grid-cols-4 gap-8">
        <div>
          <p className="font-black text-lg">StyleDecor</p>
          <p className="text-sm opacity-70 mt-2">
            Smart booking for home & ceremony decoration—packages, schedules,
            payments, and status tracking.
          </p>
        </div>

        <div>
          <p className="font-semibold">Company</p>
          <ul className="mt-3 space-y-2 text-sm opacity-70">
            <li>About</li>
            <li>Services</li>
            <li>Process</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">Working Hours</p>
          <ul className="mt-3 space-y-2 text-sm opacity-70">
            <li>Sat–Thu: 10:00 – 20:00</li>
            <li>Fri: Closed</li>
            <li>Emergency support: Available</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm opacity-70">
            <li>Email: support@styledecor.com</li>
            <li>Location: Cumilla, Bangladesh</li>
            <li>Phone: +8801XXXXXXXXX</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-base-200 py-5 text-center text-sm opacity-70">
        © {new Date().getFullYear()} StyleDecor. All rights reserved.
      </div>
    </footer>
  );
}
