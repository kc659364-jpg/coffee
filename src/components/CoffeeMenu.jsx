import { useState } from "react";
import CoffeeCard from "./CoffeeCard";

const CoffeeMenu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  const categories = ["All", "Espresso", "Latte", "Cold Coffee"];

  const coffees = [
    {
      id: 1,
      name: "Classic Espresso",
      type: "Espresso",
      description:
        "Bold and intense espresso with a rich crema and deep roasted aroma.",
      price: "149",
      rating: "4.9",
      badge: "Popular",
    },
    {
      id: 2,
      name: "Caramel Latte",
      type: "Latte",
      description:
        "Smooth espresso blended with creamy milk and a touch of caramel.",
      price: "229",
      rating: "4.8",
      badge: "Best Seller",
    },
    {
      id: 3,
      name: "Cappuccino",
      type: "Espresso",
      description:
        "A balanced combination of espresso, steamed milk and silky foam.",
      price: "199",
      rating: "4.9",
    },
    {
      id: 4,
      name: "Vanilla Latte",
      type: "Latte",
      description:
        "Velvety milk coffee with a delicate vanilla sweetness and aroma.",
      price: "219",
      rating: "4.7",
    },
    {
      id: 5,
      name: "Iced Mocha",
      type: "Cold Coffee",
      description:
        "Chilled coffee mixed with chocolate, milk and a smooth creamy finish.",
      price: "249",
      rating: "4.9",
      badge: "New",
    },
    {
      id: 6,
      name: "Cold Brew",
      type: "Cold Coffee",
      description:
        "Slow-brewed coffee served cold for a naturally smooth and refreshing taste.",
      price: "239",
      rating: "4.8",
    },
  ];

  const filteredCoffees =
    activeCategory === "All"
      ? coffees
      : coffees.filter((coffee) => coffee.type === activeCategory);

  const handleAddToCart = () => {
    setCartCount((count) => count + 1);
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#eee8dc] px-6 py-24 sm:px-10 lg:px-14 xl:px-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full border border-[#4b2419]/10" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-[500px] w-[500px] rounded-full border border-[#4b2419]/10" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#4b2419]/50">
              Our Selection
            </p>

            <h2 className="max-w-2xl font-serif text-5xl font-black leading-[0.95] tracking-tight text-[#4b2419] sm:text-6xl lg:text-7xl">
              Find Your
              <span className="block text-[#b3a17f]">Perfect Coffee.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#4b2419]/60 sm:text-lg">
              From bold espresso to refreshing cold brews, discover a coffee
              crafted exactly for your mood.
            </p>
          </div>

          {/* Cart Counter */}
          <div className="flex items-center gap-3 self-start rounded-full border border-[#4b2419]/10 bg-white/50 px-4 py-2.5 md:self-auto">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4b2419] text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
              >
                <path
                  d="M5 8H19L18 20H6L5 8Z"
                  fill="currentColor"
                />

                <path
                  d="M8.5 8V6.5C8.5 4.57 10.07 3 12 3C13.93 3 15.5 4.57 15.5 6.5V8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#4b2419]/40">
                Cart
              </p>

              <p className="text-sm font-bold text-[#4b2419]">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-12 flex flex-wrap gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-[#4b2419] text-white shadow-lg shadow-[#4b2419]/20"
                    : "border border-[#4b2419]/15 bg-white/40 text-[#4b2419]/70 hover:-translate-y-0.5 hover:bg-[#4b2419] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Coffee Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCoffees.map((coffee) => (
            <CoffeeCard
              key={coffee.id}
              name={coffee.name}
              type={coffee.type}
              description={coffee.description}
              price={coffee.price}
              rating={coffee.rating}
              badge={coffee.badge}
              onAdd={handleAddToCart}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-[30px] bg-[#4b2419] px-7 py-7 text-center sm:flex-row sm:text-left lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3a17f]">
              Can't decide?
            </p>

            <h3 className="mt-1 font-serif text-2xl font-black text-white sm:text-3xl">
              Let our barista choose for you.
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="shrink-0 rounded-full bg-[#eee8dc] px-7 py-3.5 text-sm font-bold text-[#4b2419] transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            View All Coffee
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoffeeMenu;