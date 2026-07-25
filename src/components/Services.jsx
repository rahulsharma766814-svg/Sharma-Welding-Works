function Services() {
  const services = [
    {
      title: "MS Gates",
      description: "Strong and durable MS Gate fabrication for homes and industries.",
    },
    {
      title: "SS Railings",
      description: "Modern stainless steel railings with premium finishing.",
    },
    {
      title: "Industrial Shed",
      description: "Heavy-duty industrial shed fabrication and installation.",
    },
    {
      title: "Steel Structure",
      description: "High-quality steel structures for commercial projects.",
    },
    {
      title: "Factory Fabrication",
      description: "Professional fabrication work for factories and workshops.",
    },
    {
      title: "Repair & Maintenance",
      description: "All types of welding repair and maintenance services.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-black text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500 mb-4">
          Our Services
        </h2>

        <p className="text-center text-gray-400 mb-12">
          We provide professional welding and fabrication solutions.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-8 rounded-xl shadow-lg hover:scale-105 transition duration-300 border border-zinc-800 hover:border-orange-500"
            >
              <h3 className="text-2xl font-bold text-orange-500 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-300">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;