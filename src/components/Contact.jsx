function Contact() {
  return (
    <section id="contact" className="bg-zinc-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500 mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h3 className="text-3xl font-bold mb-6">
              Sharma Welding Works
            </h3>

            <p className="text-gray-300 mb-4">
              📍 Your Address Here
            </p>

            <p className="text-gray-300 mb-4">
              📞 +91 7668148701
            </p>

            <p className="text-gray-300 mb-8">
              ✉️ sharmaweldingworks@gmail.com
            </p>

            {/* Google Map */}
            <iframe
              src="https://www.google.com/maps?q=New+Delhi&output=embed"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: "12px" }}
              loading="lazy"
              allowFullScreen
              title="Google Map"
            ></iframe>
          </div>

          {/* Right Side */}
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-lg bg-black border border-gray-700"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-lg bg-black border border-gray-700"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-lg bg-black border border-gray-700"
            ></textarea>

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-bold"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;