const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Aarav Mehta",
      role: "Coffee Lover",
      rating: 5,
      review:
        "The aroma and taste are incredible. The Arabica blend has become my perfect morning coffee.",
      initials: "AM",
    },
    {
      id: 2,
      name: "Maya Sharma",
      role: "Regular Customer",
      rating: 5,
      review:
        "Beautiful coffee, amazing presentation and such a smooth taste. Definitely one of my favorites.",
      initials: "MS",
    },
    {
      id: 3,
      name: "Rohan Patel",
      role: "Coffee Enthusiast",
      rating: 5,
      review:
        "I tried the cold brew and absolutely loved it. Fresh, balanced and not overly bitter.",
      initials: "RP",
    },
  ];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#b3a17f] px-6 py-24 sm:px-10 lg:px-14 xl:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#eee8dc]/20" />

      <div className="pointer-events-none absolute -left-32 bottom-10 h-[350px] w-[350px] rounded-full border border-[#4b2419]/10" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#4b2419]/50">
            Customer Stories
          </p>

          <h2 className="mt-4 font-serif text-5xl font-black leading-[0.95] tracking-tight text-[#4b2419] sm:text-6xl lg:text-7xl">
            Loved By
            <span className="block text-[#eee8dc]">Coffee People.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#4b2419]/65 sm:text-lg">
            Great coffee creates great moments. Here's what our coffee lovers
            have to say about their experience.
          </p>
        </div>

        {/* Reviews */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="group rounded-[30px] border border-white/30 bg-[#eee8dc]/75 p-7 shadow-xl shadow-[#4b2419]/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Rating */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-lg text-[#4b2419]">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>

                <span className="text-3xl font-serif text-[#4b2419]/15">
                  “
                </span>
              </div>

              {/* Review */}
              <p className="mt-6 min-h-[120px] text-base leading-7 text-[#4b2419]/70">
                “{review.review}”
              </p>

              {/* Customer */}
              <div className="mt-7 flex items-center gap-4 border-t border-[#4b2419]/10 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4b2419] font-serif text-sm font-black text-[#eee8dc]">
                  {review.initials}
                </div>

                <div>
                  <h3 className="font-bold text-[#4b2419]">
                    {review.name}
                  </h3>

                  <p className="mt-0.5 text-xs font-semibold text-[#4b2419]/45">
                    {review.role}
                  </p>
                </div>

                <div className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#b3a17f]/30 text-[#4b2419] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mx-auto mt-12 flex max-w-xl flex-col items-center justify-center gap-4 rounded-[28px] border border-[#4b2419]/10 bg-[#eee8dc]/40 px-6 py-5 sm:flex-row">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4b2419] font-serif text-xl font-black text-white">
            4.9
          </div>

          <div className="text-center sm:text-left">
            <div className="flex justify-center gap-1 text-[#4b2419] sm:justify-start">
              ★★★★★
            </div>

            <p className="mt-1 text-xs font-semibold text-[#4b2419]/55">
              Based on 2,000+ coffee lovers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;