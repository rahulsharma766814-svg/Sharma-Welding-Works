import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-black to-[#0B0F19] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Let's Build Something Strong Together
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            Contact Sharma Welding Works for premium welding and fabrication
            services. We are always ready to help.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-[#C0C0C0] mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[#C0C0C0] text-2xl" />
                <a
                  href="tel:+917668148701"
                  className="hover:text-[#C0C0C0]"
                >
                  +91 7668148701
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[#C0C0C0] text-2xl" />
                <a
                  href="tel:+917500657357"
                  className="hover:text-[#C0C0C0]"
                >
                  +91 7500657357
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-[#C0C0C0] text-2xl" />
                <span>sharmaweldingworks@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-[#C0C0C0] text-2xl" />
                <span>Uttar Pradesh, India</span>
              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-10">

              <a
                href="https://wa.me/917668148701"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold transition"
              >
                <FaWhatsapp />
                WhatsApp
              </a>

              <a
                href="tel:+917668148701"
                className="bg-[#C0C0C0] text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-300 transition"
              >
                Call Now
              </a>

            </div>

            {/* Google Map */}

            <div className="mt-10 rounded-2xl overflow-hidden border border-[#6B7280]">

              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Uttar+Pradesh&output=embed"
                width="100%"
                height="300"
                loading="lazy"
              ></iframe>

            </div>

          </div>

          {/* Right Side Form */}

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-[#C0C0C0] mb-8">
              Send Inquiry
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[#111827] border border-[#6B7280] rounded-xl p-4 outline-none focus:border-[#C0C0C0]"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#111827] border border-[#6B7280] rounded-xl p-4 outline-none focus:border-[#C0C0C0]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-[#111827] border border-[#6B7280] rounded-xl p-4 outline-none focus:border-[#C0C0C0]"
              />

              <textarea
                rows="6"
                placeholder="Write Your Requirement..."
                className="w-full bg-[#111827] border border-[#6B7280] rounded-xl p-4 outline-none focus:border-[#C0C0C0]"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#C0C0C0] text-black py-4 rounded-xl font-bold hover:bg-gray-300 transition"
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