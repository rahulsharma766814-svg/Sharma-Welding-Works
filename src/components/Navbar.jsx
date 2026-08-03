import { useState } from "react";
import { FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0B0F19]/95 backdrop-blur-md border-b border-[#6B7280] z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}

        <a href="#home">
          <h1 className="text-3xl font-extrabold tracking-widest text-[#C0C0C0]">
            SHARMA
          </h1>

          <p className="text-sm text-gray-300 tracking-[5px]">
            WELDING WORKS
          </p>
        </a>

        {/* Desktop Menu */}

        <ul className="hidden md:flex gap-8 text-white font-semibold">

          <li>
            <a
              href="#home"
              className="hover:text-[#C0C0C0] transition"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-[#C0C0C0] transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-[#C0C0C0] transition"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#gallery"
              className="hover:text-[#C0C0C0] transition"
            >
              Gallery
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-[#C0C0C0] transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Desktop Call Button */}

        <a
          href="tel:+917668148701"
          className="hidden md:flex items-center gap-2 bg-[#C0C0C0] text-black px-6 py-3 rounded-full font-bold hover:bg-[#9CA3AF] transition"
        >
          <FaPhoneAlt />
          Call Now
        </a>

        {/* Mobile Button */}

        <button
          className="md:hidden text-[#C0C0C0] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="md:hidden bg-[#111827] border-t border-[#6B7280]">

          <ul className="flex flex-col items-center gap-6 py-8 text-white font-semibold">

            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#gallery" onClick={() => setMenuOpen(false)}>
                Gallery
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>

            <a
              href="tel:+917668148701"
              className="bg-[#C0C0C0] text-black px-6 py-3 rounded-full font-bold"
            >
              Call Now
            </a>

          </ul>

        </div>

      )}

    </nav>
  );
}

export default Navbar;