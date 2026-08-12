const CoffeeCard = ({
  name,
  type,
  description,
  price,
  rating = "4.9",
  image,
  badge,
  onAdd,
}) => {
  return (
    <article className="group relative overflow-hidden rounded-[32px] border border-[#4b2419]/10 bg-[#eee8dc] p-4 shadow-lg shadow-[#4b2419]/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4b2419]/15">
      {/* Image Area */}
      <div className="relative flex h-[270px] items-center justify-center overflow-hidden rounded-[25px] bg-[#b3a17f]/40">
        {/* Badge */}
        {badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-[#4b2419] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {badge}
          </span>
        )}

        {/* Decorative circle */}
        <div className="absolute h-52 w-52 rounded-full bg-[#eee8dc]/50 transition-transform duration-700 group-hover:scale-110" />

        {image ? (
          <img
            src={image}
            alt={name}
            className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-[#4b2419] shadow-xl transition-transform duration-700 group-hover:rotate-6 group-hover:scale-105">
              <div className="absolute -top-5 h-7 w-20 rounded-t-full border-4 border-b-0 border-[#4b2419] bg-[#b3a17f]" />

              <div className="h-20 w-24 rounded-b-[45%] rounded-t-[12px] border-[6px] border-[#b3a17f] border-t-[#6b4638]" />

              <div className="absolute -right-5 top-8 h-12 w-10 rounded-r-full border-[6px] border-l-0 border-[#b3a17f]" />
            </div>

            <span className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#4b2419]/50">
              Freshly Roasted
            </span>
          </div>
        )}

        {/* Quick Add */}
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${name} to cart`}
          className="absolute bottom-4 right-4 z-20 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#4b2419] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:scale-110 hover:bg-[#35170f]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
          >
            <path
              d="M12 5V19M5 12H19"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4b2419]/45">
              {type}
            </p>

            <h3 className="mt-1 font-serif text-2xl font-black text-[#4b2419]">
              {name}
            </h3>
          </div>

          <span className="shrink-0 rounded-full bg-[#b3a17f]/30 px-2.5 py-1 text-xs font-bold text-[#4b2419]">
            ★ {rating}
          </span>
        </div>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#4b2419]/60">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#4b2419]/10 pt-4">
          <div>
            <span className="text-xs font-semibold text-[#4b2419]/45">
              Starting from
            </span>

            <p className="font-serif text-2xl font-black text-[#4b2419]">
              ₹{price}
            </p>
          </div>

          <button
            type="button"
            onClick={onAdd}
            className="rounded-full bg-[#4b2419] px-5 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#35170f] hover:shadow-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default CoffeeCard;