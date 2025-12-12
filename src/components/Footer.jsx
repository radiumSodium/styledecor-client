export default function Footer() {
  return (
    <footer className="border-t-2 border-black bg-base-100">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-black text-lg">StyleDecor</h3>
          <p className="text-sm opacity-70 mt-2">
            Smart home & ceremony decoration booking system.
          </p>
        </div>

        <div>
          <h4 className="font-bold">Working Hours</h4>
          <p className="text-sm opacity-70 mt-2">Sat–Thu: 10AM–8PM</p>
          <p className="text-sm opacity-70">Fri: Closed</p>
        </div>

        <div>
          <h4 className="font-bold">Contact</h4>
          <p className="text-sm opacity-70 mt-2">support@styledecor.com</p>
          <p className="text-sm opacity-70">Cumilla, Bangladesh</p>
        </div>
      </div>

      <div className="border-t-2 border-black py-4 text-center text-sm opacity-70">
        © {new Date().getFullYear()} StyleDecor. All rights reserved.
      </div>
    </footer>
  );
}
