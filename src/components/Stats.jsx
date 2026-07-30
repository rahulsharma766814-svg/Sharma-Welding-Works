import { FaProjectDiagram, FaUsers, FaSmile, FaHeadset } from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaProjectDiagram />,
      number: "150+",
      title: "Completed Projects",
    },
    {
      icon: <FaUsers />,
      number: "15+",
      title: "Expert Workers",
    },
    {
      icon: <FaSmile />,
      number: "100%",
      title: "Customer Satisfaction",
    },
    {
      icon: <FaHeadset />,
      number: "24/7",
      title: "Customer Support",
    },
  ];

  return (
    <section className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-orange-500 uppercase tracking-widest font-semibold">
            Our Achievements
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Why Customers Trust Us
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-black border border-zinc-700 rounded-2xl p-8 text-center hover:border-orange-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-orange-500 flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-orange-500">
                {item.number}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;