import hero from "../assets/images/hero.png";

function Hero() {
  return (
    <section className="bg-black text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-orange-500 text-2xl font-bold mb-4">
            Welcome To
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">
            SHARMA <br />
            <span className="text-orange-500">
              WELDING <br />
              WORKS
            </span>
          </h1>

          <p className="text-gray-300 mt-6 text-lg leading-8">
            Professional Welding & Fabrication Services for Residential,
            Commercial and Industrial Projects. We manufacture MS Gates,
            SS Railings, Steel Structures, Industrial Sheds and all kinds
            of Fabrication Work with quality workmanship.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="bg-zinc-800 px-4 py-2 rounded-full">MS Gate</span>
            <span className="bg-zinc-800 px-4 py-2 rounded-full">SS Railing</span>
            <span className="bg-zinc-800 px-4 py-2 rounded-full">Industrial Shed</span>
            <span className="bg-zinc-800 px-4 py-2 rounded-full">Steel Structure</span>
          </div>

          <div className="flex gap-4 mt-8">
            <a
              href="#contact"
              className="bg-orange-500 px-6 py-3 rounded-lg font-bold hover:bg-orange-600"
            >
              Get Free Quote
            </a>

            <a
              href="tel:+917668148701"
              className="border border-orange-500 px-6 py-3 rounded-lg font-bold hover:bg-orange-500"
            >
              Call Now
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-10 text-center">
            <div>
              <h2 className="text-4xl font-bold text-orange-500">150+</h2>
              <p>Projects</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-orange-500">15+</h2>
              <p>Workers</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-orange-500">24/7</h2>
              <p>Support</p>
            </div>
          </div>
        </div>

        {/* Right Side Image */}
        <div>
          <img
            src={hero}
            alt="Sharma Welding Works"
            className="w-full rounded-3xl border-4 border-orange-500 shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;