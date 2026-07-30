import {
  FaCheckCircle,
  FaUserTie,
  FaAward,
  FaClock,
  FaTools,
  FaShieldAlt,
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
      title: "Best Quality",
      desc: "Premium quality fabrication using strong materials.",
    },
    {
      icon: <FaClock />,
      title: "On-Time Delivery",
      desc: "We always complete projects on schedule.",
    },
    {
      icon: <FaTools />,
      title: "Modern Equipment",
      desc: "Latest welding machines and fabrication tools.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Trusted Service",
      desc: "Reliable work with complete customer satisfaction.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Affordable Price",
      desc: "Best quality work at reasonable prices.",
    },
  ];

  return (
    <section
      className="bg-gradient-to-b from-zinc-900 to-black text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-orange-500 uppercase tracking-widest font-semibold">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-extrabold mt-4">
            Trusted Welding Experts
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            We provide professional welding and fabrication services with
            quality workmanship, affordable pricing and timely delivery.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-zinc-700 hover:border-orange-500 rounded-2xl p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/20"
            >

              <div className="text-5xl text-orange-500 flex justify-center mb-6">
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

export default WhyChooseUs;