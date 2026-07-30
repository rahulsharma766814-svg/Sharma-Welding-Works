import gate1 from "../assets/images/gate1.jpg";
import gate2 from "../assets/images/gate2.jpg";
import welding from "../assets/images/welding.jpg";

// Baad me aur photos add karna ho to bas import kar lena
// import railing from "../assets/images/railing.jpg";
// import shed from "../assets/images/shed.jpg";

function Gallery() {

  const images = [
    gate1,
    gate2,
    welding,
  ];

  return (
    <section id="gallery" className="bg-black text-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-orange-500 uppercase tracking-widest font-semibold">
            Our Projects
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Project Gallery
          </h2>

          <p className="text-gray-400 mt-4">
            Some of our completed welding and fabrication projects.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {images.map((img, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-zinc-700 hover:border-orange-500 transition duration-300"
            >

              <img
                src={img}
                alt={`Project ${index + 1}`}
                className="w-full h-72 object-cover hover:scale-110 transition duration-500"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;

