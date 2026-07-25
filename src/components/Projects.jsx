import gate1 from "../assets/images/gate1.jpg";
import gate2 from "../assets/images/gate2.jpg";
import railing from "../assets/images/railing.jpg";
import shed from "../assets/images/shed.jpg";
import welding from "../assets/images/welding.jpg";
import hero from "../assets/images/hero.png";

function Projects() {
  const projects = [
    {
      image: gate1,
      title: "MS Gate Fabrication",
      desc: "Strong and stylish MS gates for homes and factories."
    },
    {
      image: gate2,
      title: "Designer Gate",
      desc: "Modern customized gate fabrication with premium finishing."
    },
    {
      image: railing,
      title: "SS Railing",
      desc: "High-quality stainless steel railings for homes and offices."
    },
    {
      image: shed,
      title: "Industrial Shed",
      desc: "Heavy-duty industrial shed fabrication and installation."
    },
    {
      image: welding,
      title: "Welding Work",
      desc: "Professional arc and gas welding for all projects."
    },
    {
      image: hero,
      title: "Steel Structure",
      desc: "Strong steel structure work for commercial projects."
    }
  ];

  return (
    <section id="projects" className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500">
          Our Projects
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-12">
          Some of our recent welding and fabrication work.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-orange-500">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-3">
                  {project.desc}
                </p>

                <button className="mt-5 bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-semibold">
                  View Project
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;