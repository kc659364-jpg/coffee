const Features = () => {
  const features = [
    {
      id: 1,
      number: "01",
      title: "Ethically Sourced",
      description:
        "We carefully select premium beans from trusted farms that respect people and nature.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
        >
          <path
            d="M12 21C12 21 5 17 5 10.5C5 6.5 8.2 3 12 3C15.8 3 19 6.5 19 10.5C19 17 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M12 20V8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M12 13C9.5 10.8 8 9.5 7 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <path
            d="M12 16C14.5 13.8 16 12.5 17 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 2,
      number: "02",
      title: "Freshly Roasted",
      description:
        "Every batch is roasted with care to preserve the natural aroma and character of every bean.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
        >
          <path
            d="M5 13H19C19 17.4 15.9 21 12 21C8.1 21 5 17.4 5 13Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M8 9C8 7.2 9 6 10 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M12 9C12 7.2 13 6 14 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M16 9C16 7.2 17 6 18 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M7 13H17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 3,
      number: "03",
      title: "Rich Flavour",
      description:
        "Balanced notes, smooth textures and deep aromas come together in every cup we serve.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
        >
          <path
            d="M4 10H18V15C18 18.3 15.3 21 12 21C8.7 21 6 18.3 6 15V10"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M18 12H19C21 12 22 13.5 22 15.5C22 17.5 20.5 19 18.5 19"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M8 6C8 4.5 9 4 9 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M12 6C12 4.5 13 4 13 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M16 6C16 4.5 17 4 17 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 4,
      number: "04",
      title: "Made With Love",
      description:
        "From the first roast to your final sip, every detail is made with passion and attention.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-8 w-8"
          fill="none"
        >
          <path
            d="M20.8 8.8C20.8 13.5 12 20 12 20C12 20 3.2 13.5 3.2 8.8C3.2 5.6 5.5 3.5 8.3 3.5C10 3.5 11.3 4.3 12 5.5C12.7 4.3 14 3.5 15.7 3.5C18.5 3.5 20.8 5.6 20.8 8.8Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M8 10.5C9 11.5 10 12 12 12C14 12 15 11.5 16 10.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#eee8dc] px-6 py-24 sm:px-10 lg:px-14 xl:px-20"
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -left-48 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-[#4b2419]/10" />

      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full border border-[#4b2419]/10" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* Heading */}
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#4b2419]/45">
              Why Choose Us
            </p>

            <h2 className="mt-4 max-w-xl font-serif text-5xl font-black leading-[0.95] tracking-tight text-[#4b2419] sm:text-6xl lg:text-7xl">
              Coffee Made
              <span className="block text-[#b3a17f]">
                The Right Way.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-[#4b2419]/60 lg:ml-auto lg:text-lg">
            We believe exceptional coffee starts long before it reaches your
            cup. That's why we focus on quality at every step, from sourcing
            the beans to the final pour.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="group relative min-h-[330px] overflow-hidden rounded-[30px] border border-[#4b2419]/10 bg-[#b3a17f]/20 p-7 transition-all duration-500 hover:-translate-y-2 hover:bg-[#4b2419] hover:shadow-2xl hover:shadow-[#4b2419]/20"
            >
              {/* Number */}
              <span className="absolute right-6 top-5 font-serif text-5xl font-black text-[#4b2419]/10 transition-colors duration-500 group-hover:text-white/10">
                {feature.number}
              </span>

              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4b2419] text-[#eee8dc] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#eee8dc] group-hover:text-[#4b2419]">
                {feature.icon}
              </div>

              {/* Content */}
              <div className="mt-12">
                <h3 className="font-serif text-2xl font-black text-[#4b2419] transition-colors duration-500 group-hover:text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-6 text-[#4b2419]/60 transition-colors duration-500 group-hover:text-white/65">
                  {feature.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="absolute bottom-7 right-7 flex h-9 w-9 items-center justify-center rounded-full border border-[#4b2419]/15 text-sm text-[#4b2419] transition-all duration-500 group-hover:translate-x-1 group-hover:border-white/20 group-hover:text-white">
                →
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Banner */}
        <div
          id="coffee"
          className="mt-8 overflow-hidden rounded-[32px] bg-[#4b2419] px-7 py-9 sm:px-10 lg:px-14"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b3a17f]">
                Our Promise
              </p>

              <h3 className="mt-2 max-w-2xl font-serif text-3xl font-black leading-tight text-white sm:text-4xl">
                Every cup should give you a reason to slow down.
              </h3>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-3xl text-[#b3a17f]">
              ☕
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;