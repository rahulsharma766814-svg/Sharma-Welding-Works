function Footer() {
  return (
    <footer className="bg-zinc-950 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-orange-500">
            SHARMA WELDING WORKS
          </h2>

          <p className="mt-4">
            Professional Welding & Fabrication Services for Residential,
            Commercial & Industrial Projects.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>

          <p>📞 +91 XXXXXXXXXX</p>
          <p>📍 Your City</p>
          <p>📧 info@sharmawelding.com</p>
        </div>

      </div>

      <hr className="my-8 border-zinc-700" />

      <p className="text-center">
        © 2026 Sharma Welding Works. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;