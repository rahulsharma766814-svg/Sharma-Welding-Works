import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFileInvoiceDollar,
  FaTools,
  FaTruck,
  FaSmile,
} from "react-icons/fa";

function WorkProcess() {
  const steps = [
    {
      icon: <FaPhoneAlt />,
      title: "Contact Us",
      desc: "Call or WhatsApp us with your requirement.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Site Visit",
      desc: "We visit your location and inspect the work.",
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: "Free Quotation",
      desc: "We provide the best quotation with no hidden charges.",
    },
    {
      icon: <FaTools />,
      title: "Fabrication",
      desc: "Our expert team starts high-quality fabrication work.",
    },
    {
      icon: <FaTruck />,
      title: "Installation",
      desc: "Safe and professional installation at your site.",
    },
    {
      icon: <FaSmile />,
      title: "Happy Customer",
      desc: "Project completed with full customer satisfaction.",
    },
  ];

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-orange-500 uppercase tracking-widest font-semibold">
            Our Process
          </p>

          <h2 className="text-5xl font-bold mt-4">
            How We Work
          </h2>

          <p className="text-gray-400 mt-4">
            Simple and professional process from inquiry to installation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-700 rounded-2xl p-8 text-center hover:border-orange-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-orange-500 flex justify-center mb-5">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {step.title}
              </h3>

              <p className="text-gray-400">
                {step.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WorkProcess;