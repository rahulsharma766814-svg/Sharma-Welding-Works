import { FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-lg border-b border-orange-500/20 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="cursor-pointer">
          <h1 className="text-3xl font-extrabold tracking-wider text-orange-500">
            SHARMA
          </h1>
          <p className="text-sm text-gray-300 -mt-1">
            Welding Works
          </p>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-white font-semibold">
          <li>
            <a href="#home" className="hover:text-orange-500 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-orange-500 transition">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-orange-500 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-orange-500 transition">
              Gallery
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-orange-500 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop Call Button */}
        <a
          href="tel:+917668148701"
          className="hidden lg:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full font-bold transition duration-300 shadow-lg shadow-orange-500/40 hover:scale-105"
        >
          <FaPhoneAlt />
          Call Now
        </a>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-2xl text-orange-500"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-zinc-900 border-t border-zinc-700">

          <a
            href="#home"
            className="block px-6 py-4 text-white hover:bg-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#about"
            className="block px-6 py-4 text-white hover:bg-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#services"
            className="block px-6 py-4 text-white hover:bg-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#gallery"
            className="block px-6 py-4 text-white hover:bg-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </a>

          <a
            href="#contact"
            className="block px-6 py-4 text-white hover:bg-orange-500"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>

          <div className="p-6">
            <a
              href="tel:+917668148701"
              className="flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-600 py-3 rounded-full font-bold"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>

        </div>
      )}
    </nav>
  );
}

export default Navbar;
