import {
  FaUserTie,
  FaAward,
  FaClock,
  FaTools,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaUserTie />,
      title: "Experienced Team",
      desc: "Professional welders with years of practical experience.",
    },
    {
      icon: <FaAward />,
      title: "Premium Quality",
      desc: "High quality fabrication with strong materials and perfect finishing.",
    },
    {
      icon: <FaClock />,
      title: "On-Time Delivery",
      desc: "We complete every project within the promised time.",
    },
    {
      icon: <FaTools />,
      title: "Modern Equipment",
      desc: "Latest welding machines and fabrication tools for precision work.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Trusted Service",
      desc: "Reliable workmanship with complete customer satisfaction.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Affordable Pricing",
      desc: "Premium quality services at competitive and transparent prices.",
    },
  ];

  return (
    <section
      id="why"
      className="bg-[#111827] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Trusted Welding Experts
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto leading-8">
            We provide professional welding and fabrication services with
            premium quality workmanship, affordable pricing and timely
            project completion.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-8 hover:border-[#C0C0C0] hover:-translate-y-2 transition-all duration-300 shadow-lg"
            >

              <div className="w-20 h-20 rounded-full bg-[#374151] flex items-center justify-center text-4xl text-[#C0C0C0] mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

        {/* Bottom CTA */}

        <div className="mt-20 bg-[#1F2937] border border-[#6B7280] rounded-3xl p-10 text-center">

          <h3 className="text-4xl font-bold">
            Need Professional Welding Services?
          </h3>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-8">
            Contact Sharma Welding Works today for high-quality fabrication,
            industrial sheds, steel structures, MS gates, SS railings and
            custom welding solutions.
          </p>

          <a
            href="#contact"
            className="inline-block mt-8 bg-[#C0C0C0] text-black px-8 py-4 rounded-xl font-bold hover:bg-[#9CA3AF] transition"
          >
            Get Free Quote
          </a>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;