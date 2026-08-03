import { FaStar, FaQuoteLeft } from "react-icons/fa";

function Reviews() {
  const reviews = [
    {
      name: "Rohit Kumar",
      work: "MS Gate Fabrication",
      review:
        "Excellent welding work. Strong quality, perfect finishing and on-time delivery. Highly recommended!",
    },
    {
      name: "Amit Sharma",
      work: "Industrial Shed",
      review:
        "Professional team with great experience. My industrial shed was completed before the deadline.",
    },
    {
      name: "Vikas Singh",
      work: "SS Railing",
      review:
        "Affordable pricing with premium quality. I am very happy with the workmanship.",
    },
  ];

  return (
    <section
      id="reviews"
      className="bg-gradient-to-b from-[#0B0F19] to-black text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#C0C0C0] uppercase tracking-[5px] font-semibold">
            Customer Reviews
          </p>

          <h2 className="text-5xl font-bold mt-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            Customer satisfaction is our biggest achievement.
          </p>

        </div>

        {/* Reviews */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {reviews.map((item, index) => (

            <div
              key={index}
              className="bg-[#1F2937] border border-[#6B7280] rounded-3xl p-8 hover:border-[#C0C0C0] transition duration-300 hover:-translate-y-2 shadow-xl"
            >

              {/* Quote */}

              <FaQuoteLeft className="text-4xl text-[#C0C0C0] mb-6" />

              {/* Review */}

              <p className="text-gray-300 leading-8 italic">
                "{item.review}"
              </p>

              {/* Stars */}

              <div className="flex gap-1 text-yellow-400 text-xl mt-6">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              {/* Name */}

              <h3 className="text-2xl font-bold mt-6">
                {item.name}
              </h3>

              <p className="text-[#C0C0C0] mt-2">
                {item.work}
              </p>

            </div>

          ))}

        </div>

        {/* Bottom Stats */}

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-2xl py-8 text-center">

            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              150+
            </h2>

            <p className="text-gray-400 mt-3">
              Completed Projects
            </p>

          </div>

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-2xl py-8 text-center">

            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              100%
            </h2>

            <p className="text-gray-400 mt-3">
              Customer Satisfaction
            </p>

          </div>

          <div className="bg-[#1F2937] border border-[#6B7280] rounded-2xl py-8 text-center">

            <h2 className="text-5xl font-bold text-[#C0C0C0]">
              5★
            </h2>

            <p className="text-gray-400 mt-3">
              Average Rating
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Reviews;