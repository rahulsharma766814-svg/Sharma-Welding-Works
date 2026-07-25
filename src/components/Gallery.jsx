import gate1 from "../assets/images/gate1.jpg";
import gate2 from "../assets/images/gate2.jpg";
import railing from "../assets/images/railing.jpg";
import shed from "../assets/images/shed.jpg";
import welding from "../assets/images/welding.jpg";

function Gallery() {
  const projects = [
    {
      image: gate1,
      title: "MS Gate",
      description: "Strong and durable MS Gate fabrication."
    },
    {
      image: gate2,
      title: "Designer Gate",
      description: "Modern gate design with premium finishing."
    },
    {
      image: railing,
      title: "SS Railing",
      description: "Stylish stainless steel railing installation."
    },
    {
      image: shed,
      title: "Industrial Shed",
      description: "Heavy-duty industrial shed fabrication."
    },
    {
      image: welding,
      title: "Welding Work",
      description: "Professional welding and fabrication services."
    }
  ];

  return (
    <section id="gallery" className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500 mb-4">
          Our Projects
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Some of our completed welding and fabrication projects.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl font-bold text-orange-500">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-3">
                  {project.description}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Gallery;

