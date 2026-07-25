function WhyChooseUs() {
  const features = [
    "Experienced Welding Team",
    "Affordable Pricing",
    "Strong & Durable Work",
    "On-Time Delivery",
    "Quality Materials",
    "Customer Satisfaction",
  ];

  return (
    <section className="bg-zinc-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500 mb-12">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-black p-8 rounded-xl border border-orange-500 hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                ✅ {item}
              </h3>

              <p className="text-gray-400">
                We provide reliable and professional welding services
                with high-quality workmanship.
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;