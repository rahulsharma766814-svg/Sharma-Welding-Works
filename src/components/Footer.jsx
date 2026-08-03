import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0B0F19] text-white border-t border-[#6B7280]">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-extrabold text-[#C0C0C0]">
              Sharma Welding Works
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              We provide premium quality MS Gates, SS Railings,
              Industrial Sheds, Steel Structures and complete
              fabrication work for Residential, Commercial and
              Industrial projects.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold text-[#C0C0C0] mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <a href="#home" className="hover:text-[#C0C0C0] transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-[#C0C0C0] transition">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-[#C0C0C0] transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#gallery" className="hover:text-[#C0C0C0] transition">
                  Gallery
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-[#C0C0C0] transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold text-[#C0C0C0] mb-6">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#C0C0C0]" />
                <a
                  href="tel:+917668148701"
                  className="hover:text-[#C0C0C0]"
                >
                  +91 7668148701
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#C0C0C0]" />
                <a
                  href="tel:+917500657357"
                  className="hover:text-[#C0C0C0]"
                >
                  +91 7500657357
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#C0C0C0]" />
                <span>sharmaweldingworks@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#C0C0C0]" />
                <span>Uttar Pradesh, India</span>
              </div>

            </div>

            {/* WhatsApp */}

            <a
              href="https://wa.me/917668148701?text=Hello%20Sharma%20Welding%20Works"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl mt-8 font-bold transition"
            >
              <FaWhatsapp />
              Chat on WhatsApp
            </a>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-[#6B7280]">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-center">
            © 2026 <span className="text-[#C0C0C0] font-semibold">Sharma Welding Works</span>. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed with ❤️ for Quality Fabrication
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
