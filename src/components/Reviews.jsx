function Reviews() {
  const reviews = [
    {
      name: "Rohit Kumar",
      work: "MS Gate Fabrication",
      review:
        "Excellent welding work. Strong quality and on-time delivery. Highly recommended!",
    },
    {
      name: "Amit Sharma",
      work: "Industrial Shed",
      review:
        "Very professional team. The shed was completed with excellent finishing.",
    },
    {
      name: "Vikas Singh",
      work: "SS Railing",
      review:
        "Affordable price with premium quality. I am very satisfied with the work.",
    },
  ];

  return (
    <section id="reviews" className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-orange-500">
          Customer Reviews
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-12">
          What our customers say about us
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-black border border-orange-500 rounded-xl p-6 hover:scale-105 transition duration-300"
            >
              <div className="text-yellow-400 text-2xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 italic">
                "{item.review}"
              </p>

              <h3 className="text-xl font-bold text-orange-500 mt-6">
                {item.name}
              </h3>

              <p className="text-gray-400">
                {item.work}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Reviews;