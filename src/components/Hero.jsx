import hero from "../assets/images/hero.png";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-[#0B0F19] via-[#111827] to-black text-white flex items-center pt-28"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <span className="inline-block bg-[#1F2937] text-[#C0C0C0] px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-[#6B7280]">
            ★ Trusted Welding Experts
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            SHARMA
            <br />
            <span className="text-[#C0C0C0]">
              WELDING
            </span>
            <br />
            WORKS
          </h1>

          <p className="text-gray-300 text-lg mt-8 leading-8">
            We provide premium quality fabrication services including
            MS Gates, SS Railings, Steel Structures, Industrial Sheds,
            Staircases, Grills and all kinds of Welding Work.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#C0C0C0]" />
              Premium Quality
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#C0C0C0]" />
              Experienced Team
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#C0C0C0]" />
              Affordable Price
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#C0C0C0]" />
              On Time Delivery
            </div>

          </div>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#contact"
              className="bg-[#C0C0C0] text-black px-8 py-4 rounded-xl font-bold hover:bg-[#9CA3AF] transition"
            >
              Get Free Quote
            </a>

            <a
              href="tel:+917668148701"
              className="border border-[#C0C0C0] px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-[#C0C0C0] hover:text-black transition"
            >
              <FaPhoneAlt />
              Call Now
            </a>

          </div>

          <div className="grid grid-cols-3 gap-8 mt-14 text-center">

            <div>
              <h2 className="text-5xl font-bold text-[#C0C0C0]">
                150+
              </h2>

              <p className="text-gray-400 mt-2">
                Projects
              </p>
            </div>

            <div>
              <h2 className="text-5xl font-bold text-[#C0C0C0]">
                15+
              </h2>

              <p className="text-gray-400 mt-2">
                Workers
              </p>
            </div>

            <div>
              <h2 className="text-5xl font-bold text-[#C0C0C0]">
                5★
              </h2>

              <p className="text-gray-400 mt-2">
                Rating
              </p>
            </div>

          </div>

        </div>

        {/* Right Image */}

        <div className="relative">

          <div className="absolute inset-0 bg-[#C0C0C0]/20 blur-3xl rounded-full"></div>

          <img
            src={hero}
            alt="Sharma Welding Works"
            className="relative w-full rounded-3xl border-4 border-[#C0C0C0] shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;