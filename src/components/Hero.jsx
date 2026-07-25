import hero from "../assets/images/hero.png";

function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-black via-zinc-900 to-black text-white min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <div>

          <p className="text-orange-500 text-xl font-semibold mb-4">
            Welcome To
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            SHARMA
            <br />
            <span className="text-orange-500">
              WELDING WORKS
            </span>
          </h1>

          <p className="text-gray-300 text-lg leading-8 mt-8">
            Professional Welding & Fabrication Services for Residential,
            Commercial and Industrial Projects. We specialize in MS Gates,
            SS Railings, Steel Structures, Industrial Sheds and all types
            of fabrication work with premium quality and on-time delivery.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-8">
            <span className="bg-zinc-800 px-4 py-2 rounded-full border border-orange-500">
              MS Gate
            </span>

            <span className="bg-zinc-800 px-4 py-2 rounded-full border border-orange-500">
              SS Railing
            </span>

            <span className="bg-zinc-800 px-4 py-2 rounded-full border border-orange-500">
              Industrial Shed
            </span>

            <span className="bg-zinc-800 px-4 py-2 rounded-full border border-orange-500">
              Steel Structure
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
            >
              Get Free Quote
            </a>

            <a
              href="tel:+917668148701"
              className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-xl font-bold transition-all duration-300"
            >
              Call Now
            </a>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 mt-14">

            <div className="bg-zinc-900 border border-orange-500 rounded-xl p-5 text-center">
              <h2 className="text-4xl font-bold text-orange-500">
                150+
              </h2>

              <p className="text-gray-400 mt-2">
                Projects
              </p>
            </div>

            <div className="bg-zinc-900 border border-orange-500 rounded-xl p-5 text-center">
              <h2 className="text-4xl font-bold text-orange-500">
                6+
              </h2>

              <p className="text-gray-400 mt-2">
                Workers
              </p>
            </div>

            <div className="bg-zinc-900 border border-orange-500 rounded-xl p-5 text-center">
              <h2 className="text-4xl font-bold text-orange-500">
                24/7
              </h2>

              <p className="text-gray-400 mt-2">
                Support
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src={hero}
            alt="Sharma Welding Works"
            className="w-full max-w-xl rounded-3xl border-4 border-orange-500 shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:scale-105 transition-all duration-500"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;