import { useState } from "react";
import { FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div>
          <h1 className="text-3xl font-bold text-orange-500">
            SHARMA
          </h1>
          <p className="text-sm text-gray-300">
            Welding Works
          </p>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-semibold">
          <li><a href="#home" className="hover:text-orange-500">Home</a></li>
          <li><a href="#about" className="hover:text-orange-500">About</a></li>
          <li><a href="#services" className="hover:text-orange-500">Services</a></li>
          <li><a href="#gallery" className="hover:text-orange-500">Gallery</a></li>
          <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>
        </ul>

        {/* Desktop Call Button */}
        <a
          href="tel:+917668148701"
          className="hidden md:flex bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-lg items-center gap-2 font-bold"
        >
          <FaPhoneAlt />
          Call Now
        </a>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 text-center py-5 space-y-4">
          <a href="#home" className="block">Home</a>
          <a href="#about" className="block">About</a>
          <a href="#services" className="block">Services</a>
          <a href="#gallery" className="block">Gallery</a>
          <a href="#contact" className="block">Contact</a>

          <a
            href="tel:+917668148701"
            className="inline-flex items-center gap-2 bg-orange-500 px-5 py-3 rounded-lg font-bold"
          >
            <FaPhoneAlt />
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
