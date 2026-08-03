import {
  FaWarehouse,
  FaIndustry,
  FaTools,
  FaDoorOpen,
  FaGripLinesVertical,
  FaHammer,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaDoorOpen />,
      title: "MS Gates",
      desc: "Heavy duty MS gates with modern design and premium finishing.",
    },
    {
      icon: <FaGripLinesVertical />,
      title: "SS Railings",
      desc: "Stylish stainless steel railings for homes, offices and buildings.",
    },
    {
      icon: <FaWarehouse />,
      title: "Industrial Shed",
      desc: "Strong industrial sheds with high quality fabrication work.",
    },
    {
      icon: <FaIndustry />,
      title: "Steel Structure",
      desc: "Industrial steel structures for factories and commercial projects.",
    },
    {
      icon: <FaHammer />,
      title: "Fabrication Work",
      desc: "Complete fabrication work according to customer requirements.",
    },
    {
      icon: <FaTools />,
      title: "Repair & Maintenance",
      desc: "Professional welding repair and maintenance services.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#0B0F19] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            Our Services
          </p>

          <h2 className="text-5xl font-bold mt-4">
            What We Provide
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            We provide complete welding and fabrication solutions
            for residential, commercial and industrial projects.
          </p>

        </div>

        {/* Services */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-8 hover:border-[#C0C0C0] hover:-translate-y-2 transition duration-300 shadow-lg"
            >

              <div className="text-5xl text-[#C0C0C0] mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

        {/* Bottom CTA */}

        <div className="text-center mt-16">

          <a
            href="#contact"
            className="inline-block bg-[#C0C0C0] text-black px-8 py-4 rounded-xl font-bold hover:bg-[#9CA3AF] transition"
          >
            Get Free Quote
          </a>

        </div>

      </div>
    </section>
  );
}

export default Services;