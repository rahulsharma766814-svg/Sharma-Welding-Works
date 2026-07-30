import {
  FaTools,
  FaWarehouse,
  FaIndustry,
  FaWrench,
  FaBuilding,
  FaHammer,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaHammer size={45} />,
      title: "MS Gates",
      desc: "Custom designed strong and stylish MS Gates."
    },
    {
      icon: <FaTools size={45} />,
      title: "SS Railings",
      desc: "Modern stainless steel railings for homes and offices."
    },
    {
      icon: <FaWarehouse size={45} />,
      title: "Industrial Shed",
      desc: "Heavy-duty industrial shed fabrication and installation."
    },
    {
      icon: <FaIndustry size={45} />,
      title: "Steel Structure",
      desc: "Reliable steel structures for commercial projects."
    },
    {
      icon: <FaBuilding size={45} />,
      title: "Factory Fabrication",
      desc: "Professional fabrication work for factories and industries."
    },
    {
      icon: <FaWrench size={45} />,
      title: "Repair & Maintenance",
      desc: "Quick repair and maintenance services with quality work."
    },
  ];

  return (
    <section
      id="services"
      className="bg-gradient-to-b from-black via-zinc-900 to-black text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-orange-500 font-semibold uppercase tracking-widest">
            Our Services
          </p>

          <h2 className="text-5xl font-extrabold mt-3">
            What We Offer
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            We deliver high-quality welding and fabrication services for
            residential, commercial and industrial projects.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-700 hover:border-orange-500 rounded-2xl p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/20"
            >

              <div className="text-orange-500 mb-6">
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

      </div>
    </section>
  );
}

export default Services;