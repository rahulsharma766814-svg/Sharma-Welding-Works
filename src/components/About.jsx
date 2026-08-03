import {
  FaTools,
  FaIndustry,
  FaUserTie,
  FaAward,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-black to-[#111827] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            About Us
          </p>

          <h2 className="text-5xl font-extrabold mt-4">
            Sharma Welding Works
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 leading-8 text-lg">
            We are a trusted welding and fabrication company providing
            premium quality work for Residential, Commercial and Industrial
            projects. Customer satisfaction and strong workmanship are our
            biggest priorities.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-10">

            <h3 className="text-4xl font-bold mb-6 text-[#C0C0C0]">
              Why Customers Trust Us
            </h3>

            <p className="text-gray-300 leading-8 mb-8">
              We manufacture premium MS Gates, SS Railings,
              Industrial Sheds, Steel Structures, Staircases,
              Grills and all fabrication work using quality
              materials and modern welding equipment.
            </p>

            <div className="space-y-5">

              <div className="flex gap-4">
                <FaAward className="text-[#C0C0C0] text-3xl mt-1" />
                <div>
                  <h4 className="font-bold text-xl">
                    Premium Quality
                  </h4>
                  <p className="text-gray-400">
                    Strong materials with excellent finishing.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaUserTie className="text-[#C0C0C0] text-3xl mt-1" />
                <div>
                  <h4 className="font-bold text-xl">
                    Experienced Workers
                  </h4>
                  <p className="text-gray-400">
                    Skilled fabrication team with years of experience.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="grid gap-6">

            <div className="bg-[#1F2937] border border-[#6B7280] rounded-2xl p-8 hover:border-[#C0C0C0] transition">

              <FaIndustry className="text-5xl text-[#C0C0C0] mb-5" />

              <h3 className="text-2xl font-bold mb-3">
                Industrial Projects
              </h3>

              <p className="text-gray-400 leading-7">
                Industrial sheds, warehouses, factories,
                steel structures and fabrication work.
              </p>

            </div>

            <div className="bg-[#1F2937] border border-[#6B7280] rounded-2xl p-8 hover:border-[#C0C0C0] transition">

              <FaTools className="text-5xl text-[#C0C0C0] mb-5" />

              <h3 className="text-2xl font-bold mb-3">
                Fabrication Services
              </h3>

              <p className="text-gray-400 leading-7">
                MS Gates, SS Railings, Staircases,
                Balcony Grills, Safety Doors and
                custom fabrication work.
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Stats */}

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          <div className="bg-[#1F2937] rounded-2xl text-center py-8 border border-[#6B7280]">
            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              150+
            </h2>
            <p className="text-gray-400 mt-3">
              Projects Completed
            </p>
          </div>

          <div className="bg-[#1F2937] rounded-2xl text-center py-8 border border-[#6B7280]">
            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              15+
            </h2>
            <p className="text-gray-400 mt-3">
              Skilled Workers
            </p>
          </div>

          <div className="bg-[#1F2937] rounded-2xl text-center py-8 border border-[#6B7280]">
            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              5★
            </h2>
            <p className="text-gray-400 mt-3">
              Customer Rating
            </p>
          </div>

          <div className="bg-[#1F2937] rounded-2xl text-center py-8 border border-[#6B7280]">
            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              24×7
            </h2>
            <p className="text-gray-400 mt-3">
              Customer Support
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;