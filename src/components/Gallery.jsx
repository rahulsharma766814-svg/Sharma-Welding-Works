import gate1 from "../assets/images/gate1.jpg";
import gate2 from "../assets/images/gate2.jpg";
import welding from "../assets/images/welding.jpg";

function Gallery() {
  const images = [
    {
      img: gate1,
      title: "MS Main Gate",
      desc: "Premium MS Gate Fabrication",
    },
    {
      img: gate2,
      title: "Designer Gate",
      desc: "Modern Steel Gate",
    },
    {
      img: welding,
      title: "Industrial Welding",
      desc: "Heavy Fabrication Work",
    },
  ];

  return (
    <section
      id="gallery"
      className="bg-gradient-to-b from-black to-[#0B0F19] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            Our Gallery
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Recent Projects
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            Some of our completed welding and fabrication projects
            completed with premium quality workmanship.
          </p>

        </div>

        {/* Gallery */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {images.map((item, index) => (

            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-[#6B7280] hover:border-[#C0C0C0] transition duration-500 shadow-xl"
            >

              <img
                src={item.img}
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-110 duration-500"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-6">

                <h3 className="text-2xl font-bold text-[#C0C0C0]">
                  {item.title}
                </h3>

                <p className="text-gray-300 mt-2">
                  {item.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom */}

        <div className="text-center mt-14">

          <a
            href="#contact"
            className="inline-block bg-[#C0C0C0] text-black px-8 py-4 rounded-xl font-bold hover:bg-[#9CA3AF] transition"
          >
            Contact For More Projects
          </a>

        </div>

      </div>
    </section>
  );
}

export default Gallery;

