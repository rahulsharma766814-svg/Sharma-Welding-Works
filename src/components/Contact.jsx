function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0F172A] text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-[#D97706]">
            Contact Us
          </h2>

          <p className="text-gray-300 mt-4">
            Fill out the form below and our team will contact you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div className="flex flex-col justify-center">

            <h3 className="text-4xl font-bold text-[#D97706] mb-6">
              Get Free Quote
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              Sharma Welding Works provides professional fabrication and welding
              services for Residential, Commercial and Industrial projects.
            </p>

            <ul className="mt-8 space-y-4 text-lg text-gray-300">
              <li>✔ MS Gate Fabrication</li>
              <li>✔ SS Railing</li>
              <li>✔ Industrial Shed</li>
              <li>✔ Steel Structure</li>
              <li>✔ Repair & Maintenance</li>
            </ul>

          </div>

          {/* Right Side Form */}
          <div className="bg-[#1E293B] p-8 rounded-2xl border border-[#334155]">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#D97706] outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#D97706] outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#D97706] outline-none"
              />

              <textarea
                rows="5"
                placeholder="Write Your Requirement..."
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-[#334155] focus:border-[#D97706] outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#B45309] hover:bg-[#D97706] py-4 rounded-xl font-bold text-lg transition"
              >
                Send Inquiry
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;