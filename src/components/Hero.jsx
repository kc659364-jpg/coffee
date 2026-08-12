import CoffeeScene from "../components3D/CoffeeScene";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#b3a17f] px-6 pt-28 sm:px-10 lg:px-14 xl:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full border border-[#4b2419]/10" />

      <div className="pointer-events-none absolute -right-48 -top-32 h-[650px] w-[650px] rounded-full border border-[#eee8dc]/20" />

      <div className="pointer-events-none absolute right-[15%] top-[18%] h-3 w-3 rounded-full bg-[#4b2419]/30" />

      <div className="pointer-events-none absolute left-[7%] top-[55%] h-2 w-2 rounded-full bg-[#4b2419]/30" />

      <div className="relative mx-auto grid min-h-[calc(100vh-112px)] max-w-[1600px] items-center lg:grid-cols-[0.9fr_1.1fr]">
        {/* LEFT CONTENT */}
        <div className="relative z-20 flex flex-col items-start pb-10 lg:pb-0">
          {/* Label */}
          <div className="mb-6 flex items-center gap-3 rounded-full border border-[#4b2419]/15 bg-[#eee8dc]/20 px-4 py-2 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4b2419]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#4b2419] sm:text-sm">
              Premium Coffee
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-[720px] font-serif text-[52px] font-black leading-[0.94] tracking-[-2.5px] text-[#4b2419] sm:text-7xl md:text-8xl lg:text-[76px] xl:text-[94px]">
            Start Your Day
            <span className="mt-2 block text-[#eee8dc]">
              With Real Beans.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[500px] text-base font-medium leading-7 text-[#4b2419]/75 sm:text-lg">
            Experience the rich aroma of freshly roasted beans, carefully
            selected from the finest coffee regions around the world.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group flex items-center gap-3 rounded-full bg-[#4b2419] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#4b2419]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#35170f]"
            >
              Explore Menu

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#about"
              className="rounded-full border-2 border-[#4b2419] px-7 py-[14px] text-sm font-bold text-[#4b2419] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4b2419] hover:text-white"
            >
              Our Story
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex items-center gap-6 sm:gap-10">
            <div>
              <h3 className="font-serif text-3xl font-black text-[#4b2419]">
                12+
              </h3>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#4b2419]/55 sm:text-xs">
                Coffee Types
              </p>
            </div>

            <div className="h-11 w-px bg-[#4b2419]/20" />

            <div>
              <h3 className="font-serif text-3xl font-black text-[#4b2419]">
                100%
              </h3>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#4b2419]/55 sm:text-xs">
                Natural Beans
              </p>
            </div>

            <div className="hidden h-11 w-px bg-[#4b2419]/20 sm:block" />

            <div className="hidden sm:block">
              <h3 className="font-serif text-3xl font-black text-[#4b2419]">
                4.9
              </h3>

              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#4b2419]/55 sm:text-xs">
                Rating
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT 3D AREA */}
        <div className="relative flex h-[560px] items-center justify-center sm:h-[650px] lg:h-[700px]">
          {/* Large Glow */}
          <div className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eee8dc]/20 blur-3xl sm:h-[520px] sm:w-[520px] lg:h-[620px] lg:w-[620px]" />

          {/* Main Circle */}
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#eee8dc]/40 sm:h-[480px] sm:w-[480px] lg:h-[570px] lg:w-[570px]" />

          {/* Inner Circle */}
          <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4b2419]/10 sm:h-[390px] sm:w-[390px] lg:h-[470px] lg:w-[470px]" />

          {/* Decorative dots */}
          <span className="absolute left-[12%] top-[25%] h-3 w-3 rounded-full bg-[#4b2419]/30" />

          <span className="absolute right-[12%] top-[18%] h-2 w-2 rounded-full bg-[#eee8dc]/80" />

          <span className="absolute bottom-[22%] left-[15%] h-2 w-2 rounded-full bg-[#4b2419]/25" />

          <span className="absolute bottom-[17%] right-[18%] h-3 w-3 rounded-full bg-[#4b2419]/20" />

          {/* 3D Scene */}
          <div className="relative z-10 h-full w-full">
            <CoffeeScene />
          </div>

          {/* Product Card */}
          <div className="absolute bottom-4 left-1/2 z-20 flex w-[275px] -translate-x-1/2 items-center gap-4 rounded-[24px] border border-white/40 bg-[#eee8dc]/85 p-3 shadow-2xl backdrop-blur-xl sm:bottom-7 sm:left-auto sm:right-2 sm:translate-x-0 lg:right-0">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#4b2419]">
              <div className="h-7 w-7 rounded-b-xl border-4 border-[#b3a17f] border-t-[#b3a17f]" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4b2419]/50">
                Signature Roast
              </p>

              <h3 className="mt-1 font-serif text-lg font-black text-[#4b2419]">
                Arabica Blend
              </h3>

              <div className="mt-1 flex items-center gap-1 text-xs font-bold text-[#4b2419]">
                <span>★★★★★</span>

                <span className="text-[#4b2419]/50">
                  4.9
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#menu"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#4b2419]/50 transition-colors hover:text-[#4b2419] md:flex"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.35em]">
          Scroll
        </span>

        <span className="h-8 w-px bg-[#4b2419]/30" />
      </a>
    </section>
  );
};

export default Hero;