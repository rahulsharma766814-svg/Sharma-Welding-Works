function About() {
  return (
    <section
      id="about"
      className="bg-zinc-900 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div>
          <h2 className="text-5xl font-bold text-orange-500 mb-6">
            About Sharma Welding Works
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-6">
            Sharma Welding Works provides professional welding and
            fabrication services for residential, commercial and
            industrial projects.
          </p>

          <p className="text-gray-300 text-lg leading-8">
            We specialize in MS Gates, SS Railings, Steel Structures,
            Industrial Sheds and all types of fabrication work with
            high-quality finishing and customer satisfaction.
          </p>

          <a
            href="#contact"
            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-bold"
          >
            Contact Us
          </a>
        </div>

        {/* Right */}
        <div className="bg-black p-8 rounded-2xl border border-orange-500">

          <h3 className="text-3xl font-bold text-orange-500 mb-6">
            Why Choose Us?
          </h3>

          <ul className="space-y-4 text-lg">
            <li>✅ Experienced Welding Team</li>
            <li>✅ High Quality Materials</li>
            <li>✅ Affordable Pricing</li>
            <li>✅ On-Time Project Delivery</li>
            <li>✅ Industrial & Commercial Work</li>
            <li>✅ 100% Customer Satisfaction</li>
          </ul>

        </div>

      </div>
    </section>
  );
}

export default About;