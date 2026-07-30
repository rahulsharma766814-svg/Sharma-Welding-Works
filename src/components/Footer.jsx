import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-800">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Company */}

          <div>
            <h2 className="text-3xl font-bold text-orange-500">
              Sharma Welding Works
            </h2>

            <p className="text-gray-400 mt-5 leading-7">
              We provide premium MS Gates, SS Railings, Steel Structures,
              Industrial Sheds and complete Fabrication Work with quality
              workmanship.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-2xl font-semibold mb-5 text-orange-500">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li><a href="#home" className="hover:text-orange-500">Home</a></li>

              <li><a href="#about" className="hover:text-orange-500">About</a></li>

              <li><a href="#services" className="hover:text-orange-500">Services</a></li>

              <li><a href="#gallery" className="hover:text-orange-500">Gallery</a></li>

              <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>

            </ul>
          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold mb-5 text-orange-500">
              Contact Info
            </h3>

            <p className="flex items-center gap-3 mb-3">
              <FaPhoneAlt className="text-orange-500" />
              <a href="tel:+917668148701">+91 7668148701</a>
            </p>

            <p className="flex items-center gap-3 mb-3">
              <FaPhoneAlt className="text-orange-500" />
              <a href="tel:+917500657357">+91 7500657357</a>
            </p>

            <p className="flex items-center gap-3 mb-3">
              <FaEnvelope className="text-orange-500" />
              sharmaweldingworks@gmail.com
            </p>

            <p className="flex items-center gap-3 mb-5">
              <FaMapMarkerAlt className="text-orange-500" />
              Uttar Pradesh, India
            </p>

            <div className="flex gap-5 text-3xl">

              <a
                href="https://wa.me/917668148701"
                target="_blank"
                rel="noreferrer"
                className="text-green-500 hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>

            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-semibold transition"
            >
              View on Google Maps
            </a>

          </div>

        </div>

      </div>

      <div className="border-t border-zinc-800 py-5 text-center text-gray-400">
        © 2026 Sharma Welding Works. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
